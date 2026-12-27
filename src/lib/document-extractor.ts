import zlib from "node:zlib";

export const SUPPORTED_DOCUMENT_EXTENSIONS = [
  "pdf",
  "ppt",
  "pptx",
  "doc",
  "docx",
] as const;

export type SupportedDocumentExtension = (typeof SUPPORTED_DOCUMENT_EXTENSIONS)[number];

export const MAX_DOCUMENT_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB

export function getDocumentExtension(fileName: string): string {
  const parts = fileName.trim().toLowerCase().split(".");
  return parts.length > 1 ? parts[parts.length - 1] : "";
}

export function validateDocumentUpload(
  fileName: string,
  byteLength: number
): { ok: true; ext: SupportedDocumentExtension } | { ok: false; error: string; status: number } {
  const ext = getDocumentExtension(fileName);
  if (!(SUPPORTED_DOCUMENT_EXTENSIONS as readonly string[]).includes(ext)) {
    return {
      ok: false,
      error: "Unsupported file type. Please upload a .pdf, .ppt, .pptx, .doc, or .docx document.",
      status: 400,
    };
  }
  if (byteLength <= 0) {
    return {
      ok: false,
      error: "Uploaded document is empty.",
      status: 400,
    };
  }
  if (byteLength > MAX_DOCUMENT_UPLOAD_BYTES) {
    return {
      ok: false,
      error: "Document exceeds the 20 MB upload limit.",
      status: 413,
    };
  }
  return { ok: true, ext: ext as SupportedDocumentExtension };
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripXmlToLines(xml: string): string {
  return decodeXmlEntities(
    xml
      .replace(/<\/(w:p|a:p|w:tr|p:sp)>/g, "\n")
      .replace(/<w:br[^>]*\/>/g, "\n")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

/**
 * Pure-Node ZIP reader for .docx (`word/document.xml`) and .pptx (`ppt/slides/slide*.xml`).
 * Avoids external native or zip dependencies so it works across Node and Cloudflare Workers.
 */
export function extractTextFromDocxOrPptxBuffer(
  buffer: Buffer,
  ext: "docx" | "pptx"
): string {
  const entries: Array<{ name: string; content: string }> = [];
  let offset = 0;

  while (offset + 30 <= buffer.length) {
    const sig = buffer.readUInt32LE(offset);
    if (sig !== 0x04034b50) {
      break;
    }

    const flags = buffer.readUInt16LE(offset + 6);
    const compression = buffer.readUInt16LE(offset + 8);
    let compressedSize = buffer.readUInt32LE(offset + 18);
    const fileNameLen = buffer.readUInt16LE(offset + 26);
    const extraLen = buffer.readUInt16LE(offset + 28);

    const nameStart = offset + 30;
    const dataStart = nameStart + fileNameLen + extraLen;
    if (dataStart > buffer.length) break;

    const entryName = buffer.toString("utf8", nameStart, nameStart + fileNameLen);

    // Handle data descriptor bit (bit 3) when compressedSize is 0 in local header
    if ((flags & 0x0008) !== 0 && compressedSize === 0) {
      const nextSigOffset = buffer.indexOf(Buffer.from([0x50, 0x4b, 0x03, 0x04]), dataStart);
      const cdSigOffset = buffer.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]), dataStart);
      const boundary =
        nextSigOffset !== -1 && cdSigOffset !== -1
          ? Math.min(nextSigOffset, cdSigOffset)
          : nextSigOffset !== -1
            ? nextSigOffset
            : cdSigOffset !== -1
              ? cdSigOffset
              : buffer.length;
      compressedSize = Math.max(0, boundary - dataStart);
    }

    const dataEnd = Math.min(buffer.length, dataStart + compressedSize);
    const rawSlice = buffer.subarray(dataStart, dataEnd);

    const isTarget =
      ext === "docx"
        ? entryName === "word/document.xml"
        : /^ppt\/slides\/slide\d+\.xml$/i.test(entryName);

    if (isTarget) {
      try {
        const xmlBuf =
          compression === 8
            ? zlib.inflateRawSync(rawSlice)
            : compression === 0
              ? rawSlice
              : Buffer.alloc(0);
        if (xmlBuf.length > 0) {
          const text = stripXmlToLines(xmlBuf.toString("utf8"));
          if (text) entries.push({ name: entryName, content: text });
        }
      } catch {
        // Ignore corrupt/descriptor-delimited entry and continue scanning
      }
    }

    offset = dataEnd;
    // Skip optional 12- or 16-byte data descriptor if present
    if ((flags & 0x0008) !== 0 && offset + 4 <= buffer.length) {
      if (buffer.readUInt32LE(offset) === 0x08074b50) {
        offset += 16;
      }
    }
  }

  if (ext === "pptx") {
    entries.sort((a, b) => {
      const numA = Number(a.name.match(/slide(\d+)\.xml/i)?.[1] || 0);
      const numB = Number(b.name.match(/slide(\d+)\.xml/i)?.[1] || 0);
      return numA - numB;
    });
    return entries
      .map((e, idx) => `Slide ${idx + 1}:\n${e.content}`)
      .join("\n\n");
  }

  return entries.map((e) => e.content).join("\n\n");
}

/**
 * Fallback text extraction for legacy binary .doc / .ppt or offline PDF fallback.
 * Filters out PDF object/catalog/font dictionary syntax so raw binary markers never leak into drafts.
 */
export function extractFallbackTextFromBinaryBuffer(buffer: Buffer): string {
  const asciiMatches = buffer.toString("latin1").match(/[A-Za-z][A-Za-z0-9 ,.;:!?'"()\-]{24,}/g) || [];
  const filtered = asciiMatches
    .map((s) => s.trim())
    .filter(
      (s) =>
        !/(\/Type|\/Catalog|\/Pages|\/StructTreeRoot|\/MarkInfo|\/Font|\/Resources|\/MediaBox|\/Producer|\/Creator|\/CreationDate|\/ModDate|\/Filter|\/FlateDecode|\/ExtGState|\d+\s+0\s+R|^(obj|endobj|stream|endstream|xref|trailer|Root|FontDescriptor))/i.test(
          s
        )
    )
    .filter((s) => /[a-z]{3,}\s+[a-z]{2,}/i.test(s));
  return filtered.slice(0, 120).join("\n");
}
