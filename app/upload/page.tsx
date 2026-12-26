"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, FileText, AlertCircle } from "lucide-react";
import { parseContractClient } from "@/lib/pdf/parse-client";

export default function UploadPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "parsing" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [segments, setSegments] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string>("");

  const handleFile = useCallback(
    async (file: File) => {
      if (file.type !== "application/pdf") {
        setStatus("error");
        setError("Please upload a PDF file.");
        return;
      }
      setStatus("parsing");
      setError(null);
      setFileName(file.name);
      try {
        const result = await parseContractClient(file);
        setSegments(result.segments);
        setStatus("ready");
      } catch (e) {
        setStatus("error");
        setError(e instanceof Error ? e.message : "Failed to parse PDF.");
      }
    },
    []
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const analyze = useCallback(() => {
    const encoded = encodeURIComponent(JSON.stringify(segments));
    router.push(`/review?segments=${encoded}&name=${encodeURIComponent(fileName)}`);
  }, [segments, fileName, router]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Upload a contract</h1>
      <p className="mb-10 text-slate-600">
        Drag a PDF here. Parsing happens locally in your browser with pdf.js. The original document never leaves your machine.
      </p>

      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className="card flex flex-col items-center justify-center gap-4 border-2 border-dashed border-slate-300 p-12 text-center transition-colors hover:border-brand-400"
      >
        <UploadCloud className="h-12 w-12 text-slate-400" />
        <div>
          <label htmlFor="file-input" className="btn-primary cursor-pointer">
            <FileText className="h-4 w-4" />
            Choose a PDF
          </label>
          <input
            id="file-input"
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={onInputChange}
          />
        </div>
        <p className="text-xs text-slate-500">or drag and drop</p>
      </div>

      {status === "parsing" && (
        <div className="mt-8 rounded-md bg-brand-50 p-4 text-sm text-brand-800">
          Parsing {fileName} locally with pdf.js…
        </div>
      )}

      {status === "ready" && (
        <div className="mt-8 rounded-md border border-brand-200 bg-brand-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-brand-900">
            <FileText className="h-4 w-4" />
            {fileName}
          </div>
          <p className="mb-4 text-sm text-slate-700">
            Parsed {segments.length} segments. Review the count, then run the analysis.
          </p>
          <button onClick={analyze} className="btn-primary">
            Analyze {segments.length} segments
          </button>
        </div>
      )}

      {status === "error" && (
        <div className="mt-8 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </main>
  );
}
