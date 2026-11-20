/**
 * Extracts the text layer of a PDF in the browser with PDF.js (Mozilla).
 *
 * The file is read from the visitor's device and parsed in a Web Worker on
 * the page. Nothing is uploaded. PDF.js is loaded only when someone opens a
 * PDF, so it adds nothing to the Word Counter's normal page weight.
 *
 * Only PDFs that contain real text can be counted. A scanned PDF is a set of
 * page images, so it has no text layer and needs OCR first.
 */

export const MAX_PDF_BYTES = 50 * 1024 * 1024;

export class PdfTextError extends Error {
  constructor(
    message: string,
    public readonly reason: "too-large" | "password" | "invalid" | "no-text" | "failed",
  ) {
    super(message);
  }
}

export interface PdfText {
  text: string;
  pages: number;
  /** Pages that had no extractable text (likely scanned images or blank pages). */
  emptyPages: number;
}

interface TextItemLike {
  str?: string;
  hasEOL?: boolean;
}

export async function extractPdfText(file: File): Promise<PdfText> {
  if (file.size > MAX_PDF_BYTES) {
    throw new PdfTextError("This PDF is larger than 50 MB. Try a smaller file or copy the text you need.", "too-large");
  }

  const pdfjs = await import("pdfjs-dist");
  if (!pdfjs.GlobalWorkerOptions.workerPort) {
    pdfjs.GlobalWorkerOptions.workerPort = new Worker(new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url), {
      type: "module",
    });
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({
    data,
    // Only the text layer is needed: don't install fonts or render XFA forms.
    disableFontFace: true,
    enableXfa: false,
  });

  let doc;
  try {
    doc = await task.promise;
  } catch (e) {
    const name = e instanceof Error ? e.name : "";
    if (name === "PasswordException") {
      throw new PdfTextError("This PDF is password-protected. Open it in a PDF reader, then copy and paste the text.", "password");
    }
    if (name === "InvalidPDFException") {
      throw new PdfTextError("This file doesn’t look like a valid PDF.", "invalid");
    }
    throw new PdfTextError("This PDF couldn’t be read. Try copying the text from a PDF reader instead.", "failed");
  }

  try {
    const pages: string[] = [];
    let emptyPages = 0;
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      let pageText = "";
      for (const item of content.items as TextItemLike[]) {
        if (typeof item.str !== "string") continue;
        pageText += item.str;
        if (item.hasEOL) pageText += "\n";
      }
      pageText = pageText.replace(/[ \t]+\n/g, "\n").trim();
      if (!/[\p{L}\p{N}]/u.test(pageText)) emptyPages++;
      pages.push(pageText);
      page.cleanup();
    }
    const text = pages.filter(Boolean).join("\n\n");
    if (!text) {
      throw new PdfTextError(
        "No selectable text was found. This is probably a scanned PDF (page images), which needs OCR before its words can be counted.",
        "no-text",
      );
    }
    return { text, pages: doc.numPages, emptyPages };
  } finally {
    await task.destroy();
  }
}
