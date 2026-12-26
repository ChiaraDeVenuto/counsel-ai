/**
 * Counsel AI — Client-side PDF parsing
 *
 * Runs entirely in the browser via pdf.js loaded from CDN. The original
 * PDF bytes never leave the client. Only the extracted and segmented
 * text is sent to the analysis route, and only after explicit user consent.
 *
 * pdf.js is loaded from the CDN because bundling the worker with
 * Next.js/Terser produces a non-functional worker build. The CDN path
 * is pinned to a specific version for reproducibility.
 */

const PDFJS_VERSION = "4.6.82";
const PDFJS_CDN_BASE = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}`;

interface PdfJsTextItem {
  str?: string;
}
interface PdfJsTextContent {
  items: Array<PdfJsTextItem | unknown>;
}
interface PdfJsPage {
  getTextContent: () => Promise<PdfJsTextContent>;
}
interface PdfJsDocument {
  numPages: number;
  getPage: (n: number) => Promise<PdfJsPage>;
  destroy: () => Promise<void>;
}
interface PdfJsDocumentProxy {
  promise: Promise<PdfJsDocument>;
}
interface PdfJsGlobalWorkerOptions {
  workerSrc: string;
}
interface PdfJsLib {
  getDocument: (params: { data: ArrayBuffer }) => PdfJsDocumentProxy;
  GlobalWorkerOptions: PdfJsGlobalWorkerOptions;
}

type PdfJsModule = PdfJsLib;

let pdfjsPromise: Promise<PdfJsModule> | null = null;

async function loadPdfJs(): Promise<PdfJsModule> {
  if (pdfjsPromise) return pdfjsPromise;

  pdfjsPromise = (async () => {
    // Load pdf.js from the CDN by injecting a script tag, then access
    // the global it exposes.
    await new Promise<void>((resolve, reject) => {
      const w = window as unknown as { pdfjsLib?: PdfJsLib };
      if (w.pdfjsLib) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = `${PDFJS_CDN_BASE}/build/pdf.min.mjs`;
      script.type = "module";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load pdf.js from CDN"));
      document.head.appendChild(script);
    });

    const lib = (window as unknown as { pdfjsLib: PdfJsLib }).pdfjsLib;
    if (!lib) {
      throw new Error("pdf.js global not found after script load");
    }
    lib.GlobalWorkerOptions.workerSrc = `${PDFJS_CDN_BASE}/build/pdf.worker.min.mjs`;
    return lib;
  })();

  return pdfjsPromise;
}

/**
 * Extract raw text from a PDF File, page by page.
 * Returns the full text concatenated with page breaks.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const lib = await loadPdfJs();
  const buffer = await file.arrayBuffer();
  const doc = await lib.getDocument({ data: buffer }).promise;

  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => {
        if (typeof item === "object" && item !== null && "str" in item) {
          return (item as PdfJsTextItem).str ?? "";
        }
        return "";
      })
      .join(" ");
    pages.push(text);
  }

  await doc.destroy();
  return pages.join("\n\n");
}

/**
 * Segment raw contract text into clause candidates.
 *
 * Uses a lightweight heuristic: legal documents typically use numbered
 * sections (1, 2, 3 ... or 1.1, 1.2 ...). Each segment becomes a candidate
 * clause for the model to evaluate.
 */
export function segmentContractText(text: string): string[] {
  // Match numbered section headers: "1.", "1.1", "Section 1", "ARTICLE 2"
  const sectionRegex = /(?:^|\n)\s*(?:(?:ARTICLE|Section|SECTION)\s+)?(\d+(?:\.\d+)*)\.?\s+/g;

  const segments: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = sectionRegex.exec(text)) !== null) {
    const segmentStart = match.index;
    if (segmentStart > lastIndex) {
      const candidate = text.slice(lastIndex, segmentStart).trim();
      if (candidate.length > 30) segments.push(candidate);
    }
    lastIndex = segmentStart;
  }

  // Trailing segment after the last section header
  const trailing = text.slice(lastIndex).trim();
  if (trailing.length > 30) segments.push(trailing);

  // Fallback: if the heuristic found no segments, split by paragraph
  if (segments.length === 0) {
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 30);
    return paragraphs.length > 0 ? paragraphs : [text];
  }

  return segments;
}

/**
 * Full client-side pipeline: extract, segment, return to UI.
 * The user sees the segment count before approving the analysis call.
 */
export async function parseContractClient(file: File): Promise<{
  rawText: string;
  segments: string[];
  pageCount: number;
}> {
  const rawText = await extractTextFromPdf(file);
  const segments = segmentContractText(rawText);
  const pageCount = rawText.split(/\n\s*\n/).length;
  return { rawText, segments, pageCount };
}
