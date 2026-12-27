import test from "node:test";
import assert from "node:assert/strict";
import zlib from "node:zlib";
import {
  extractFallbackTextFromBinaryBuffer,
  extractTextFromDocxOrPptxBuffer,
  validateDocumentUpload,
} from "../src/lib/document-extractor.ts";

/**
 * Build a minimal valid ZIP buffer containing a single stored or deflated entry
 * so we can test .docx / .pptx XML extraction without external binary fixtures.
 */
function buildSingleEntryZip(entryName: string, content: string): Buffer {
  const nameBuf = Buffer.from(entryName, "utf8");
  const rawData = Buffer.from(content, "utf8");
  const compressed = zlib.deflateRawSync(rawData);

  // Local file header (30 bytes + name)
  const localHeader = Buffer.alloc(30 + nameBuf.length);
  localHeader.writeUInt32LE(0x04034b50, 0); // signature
  localHeader.writeUInt16LE(20, 4); // version needed
  localHeader.writeUInt16LE(0, 6); // flags
  localHeader.writeUInt16LE(8, 8); // compression method: deflate
  localHeader.writeUInt16LE(0, 10);
  localHeader.writeUInt16LE(0, 12);
  localHeader.writeUInt32LE(0, 14); // crc32 (not checked by our extractor)
  localHeader.writeUInt32LE(compressed.length, 18);
  localHeader.writeUInt32LE(rawData.length, 22);
  localHeader.writeUInt16LE(nameBuf.length, 26);
  localHeader.writeUInt16LE(0, 28); // extra len
  nameBuf.copy(localHeader, 30);

  // Central directory header (46 bytes + name)
  const cdOffset = localHeader.length + compressed.length;
  const cdHeader = Buffer.alloc(46 + nameBuf.length);
  cdHeader.writeUInt32LE(0x02014b50, 0);
  cdHeader.writeUInt16LE(20, 4);
  cdHeader.writeUInt16LE(20, 6);
  cdHeader.writeUInt16LE(0, 8);
  cdHeader.writeUInt16LE(8, 10);
  cdHeader.writeUInt16LE(0, 12);
  cdHeader.writeUInt16LE(0, 14);
  cdHeader.writeUInt32LE(0, 16);
  cdHeader.writeUInt32LE(compressed.length, 20);
  cdHeader.writeUInt32LE(rawData.length, 24);
  cdHeader.writeUInt16LE(nameBuf.length, 28);
  cdHeader.writeUInt16LE(0, 30);
  cdHeader.writeUInt16LE(0, 32);
  cdHeader.writeUInt16LE(0, 34);
  cdHeader.writeUInt16LE(0, 36);
  cdHeader.writeUInt32LE(0, 38);
  cdHeader.writeUInt32LE(0, 42);
  nameBuf.copy(cdHeader, 46);

  // End of central directory (22 bytes)
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(1, 8);
  eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(cdHeader.length, 12);
  eocd.writeUInt32LE(cdOffset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([localHeader, compressed, cdHeader, eocd]);
}

test("validateDocumentUpload accepts pdf, ppt, pptx, doc, docx and rejects invalid types/sizes", () => {
  assert.equal(validateDocumentUpload("report.pdf", 1024).ok, true);
  assert.equal(validateDocumentUpload("slides.pptx", 1024).ok, true);
  assert.equal(validateDocumentUpload("slides.ppt", 1024).ok, true);
  assert.equal(validateDocumentUpload("draft.docx", 1024).ok, true);
  assert.equal(validateDocumentUpload("draft.doc", 1024).ok, true);

  const badExt = validateDocumentUpload("malware.exe", 1024);
  assert.equal(badExt.ok, false);

  const tooBig = validateDocumentUpload("huge.pdf", 25 * 1024 * 1024);
  assert.equal(tooBig.ok, false);
});

test("extractTextFromDocxOrPptxBuffer extracts slide and document XML text", () => {
  const docxZip = buildSingleEntryZip(
    "word/document.xml",
    "<w:document><w:body><w:p><w:r><w:t>Kiran Singh Foundation</w:t></w:r></w:p><w:p><w:r><w:t>Student Research Monograph</w:t></w:r></w:p></w:body></w:document>"
  );
  const docxText = extractTextFromDocxOrPptxBuffer(docxZip, "docx");
  assert.match(docxText, /Kiran Singh Foundation/);
  assert.match(docxText, /Student Research Monograph/);

  const pptxZip = buildSingleEntryZip(
    "ppt/slides/slide1.xml",
    "<p:sld><p:cSld><p:spTree><p:sp><p:txBody><a:p><a:r><a:t>Winter Internship 2027</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>"
  );
  const pptxText = extractTextFromDocxOrPptxBuffer(pptxZip, "pptx");
  assert.match(pptxText, /Winter Internship 2027/);
});

test("extractFallbackTextFromBinaryBuffer strips raw PDF catalog/object markers", () => {
  const rawPdfHeader = Buffer.from(
    "%PDF-1.7\n1 0 obj\n<</Type/Catalog/Pages 2 0 R/Lang(en) /StructTreeRoot 150 0 R/MarkInfo<</Marked true>>>>\nendobj\n",
    "latin1"
  );
  const extracted = extractFallbackTextFromBinaryBuffer(rawPdfHeader);
  assert.equal(extracted, "");
});
