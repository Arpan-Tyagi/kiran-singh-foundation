import { NextRequest, NextResponse } from "next/server";
import { verifySignedAdminToken } from "@/lib/admin-auth";
import {
  extractFallbackTextFromBinaryBuffer,
  extractTextFromDocxOrPptxBuffer,
  validateDocumentUpload,
} from "@/lib/document-extractor";
import { generateEditorialDraftFromDocument } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const rawCookie = req.cookies.get("ksf-admin-session")?.value;
    const verifiedSession = await verifySignedAdminToken(rawCookie);

    if (!verifiedSession) {
      return NextResponse.json(
        { error: "Unauthorized: Valid signed administrator session required." },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const targetToneRaw = formData.get("targetTone");
    const targetTone =
      targetToneRaw === "urgent_call" || targetToneRaw === "scholarly"
        ? targetToneRaw
        : "institutional";

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "A document file (.pdf, .ppt, .pptx, .doc, .docx) is required." },
        { status: 400 }
      );
    }

    const validation = validateDocumentUpload(file.name, file.size);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: validation.status });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let extractedText = "";
    if (validation.ext === "docx" || validation.ext === "pptx") {
      extractedText = extractTextFromDocxOrPptxBuffer(buffer, validation.ext);
    }
    if (!extractedText && validation.ext !== "pdf") {
      extractedText = extractFallbackTextFromBinaryBuffer(buffer);
    }
    if (!extractedText && validation.ext === "pdf") {
      extractedText = extractFallbackTextFromBinaryBuffer(buffer);
    }

    const draft = await generateEditorialDraftFromDocument({
      fileName: file.name,
      ext: validation.ext,
      pdfBase64: validation.ext === "pdf" ? buffer.toString("base64") : undefined,
      extractedText,
      targetTone,
    });

    return NextResponse.json(
      {
        ...draft,
        sourceFileName: file.name,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in /api/ai/draft-document:", error);
    return NextResponse.json(
      {
        error: "Failed to process uploaded document into blog draft.",
        details: error?.message,
      },
      { status: 500 }
    );
  }
}
