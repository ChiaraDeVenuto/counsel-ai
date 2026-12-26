"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { RiskCard } from "@/components/risk-card";
import { SeverityBadge } from "@/components/severity-badge";
import { NegotiationScript } from "@/components/negotiation-script";
import type { AnalysisResult, ClauseRisk } from "@/lib/ai/schema";
import { sampleContracts } from "@/lib/samples/contracts";
import { Loader2, Download, FileText, AlertTriangle } from "lucide-react";

const SEVERITY_ORDER: Record<ClauseRisk["severity"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export default function ReviewPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-5xl px-6 py-24 text-center">
          <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-brand-600" />
          <h1 className="text-xl font-semibold text-slate-900">Loading…</h1>
        </main>
      }
    >
      <ReviewContent />
    </Suspense>
  );
}

function ReviewContent() {
  const params = useSearchParams();
  const sampleId = params.get("sample");
  const segmentsParam = params.get("segments");
  const fileName = params.get("name") ?? "contract.pdf";

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeClause, setActiveClause] = useState<number | null>(null);

  useEffect(() => {
    let segments: string[];
    if (sampleId && sampleId in sampleContracts) {
      segments = sampleContracts[sampleId].segments;
    } else if (segmentsParam) {
      try {
        segments = JSON.parse(decodeURIComponent(segmentsParam));
      } catch {
        setStatus("error");
        setError("Could not read contract segments from URL.");
        return;
      }
    } else {
      setStatus("error");
      setError("No contract provided.");
      return;
    }

    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ segments, documentType: sampleId }),
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Analysis failed: ${res.status}`);
        }
        const data = (await res.json()) as AnalysisResult;
        setResult(data);
        setStatus("ready");
      } catch (e) {
        if (controller.signal.aborted) return;
        setStatus("error");
        setError(e instanceof Error ? e.message : "Analysis failed.");
      }
    })();

    return () => controller.abort();
  }, [sampleId, segmentsParam]);

  const sortedClauses = result?.clauses
    ? [...result.clauses].sort(
        (a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]
      )
    : [];

  if (status === "loading") {
    return (
      <main className="mx-auto max-w-5xl px-6 py-24 text-center">
        <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-brand-600" />
        <h1 className="text-xl font-semibold text-slate-900">Analyzing the contract…</h1>
        <p className="mt-2 text-sm text-slate-600">
          The model is reviewing each segment against six risk categories. Risk cards appear as they arrive.
        </p>
      </main>
    );
  }

  if (status === "error" || !result) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <AlertTriangle className="mx-auto mb-4 h-10 w-10 text-red-500" />
        <h1 className="text-xl font-semibold text-slate-900">Something went wrong</h1>
        <p className="mt-2 text-sm text-slate-600">{error}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <FileText className="h-4 w-4" />
          {fileName}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Risk analysis</h1>
        <p className="mt-2 max-w-3xl text-slate-600">{result.document_summary}</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm font-medium text-slate-700">Overall severity:</span>
          <SeverityBadge severity={result.overall_severity} />
          <span className="text-sm text-slate-500">
            {result.clauses.length} clause{result.clauses.length === 1 ? "" : "s"} flagged
          </span>
        </div>
      </header>

      {result.clauses.length === 0 ? (
        <div className="card p-8 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No high-risk clauses detected</h2>
          <p className="mt-2 text-sm text-slate-600">
            The model did not flag any clauses above market-standard risk. A contract with zero flags is a valid result.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {sortedClauses.map((clause, i) => (
            <RiskCard
              key={i}
              clause={clause}
              index={i}
              active={activeClause === i}
              onClick={() => setActiveClause(activeClause === i ? null : i)}
            />
          ))}
        </div>
      )}

      {sortedClauses.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Negotiation playbook</h2>
          <p className="mb-6 text-sm text-slate-600">
            Copy the script for each flagged clause and paste it into your reply to the counterparty. The suggested rewrite is included.
          </p>
          <div className="flex flex-col gap-4">
            {sortedClauses.map((clause, i) => (
              <NegotiationScript key={i} clause={clause} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-8 sm:flex-row">
        <button
          onClick={() => exportMarkdown(result, fileName)}
          className="btn-outline"
        >
          <Download className="h-4 w-4" />
          Export Markdown report
        </button>
        <button
          onClick={() => exportPdf(result, fileName)}
          className="btn-primary"
        >
          <Download className="h-4 w-4" />
          Export PDF report
        </button>
      </section>
    </main>
  );
}

function exportMarkdown(result: AnalysisResult, fileName: string) {
  const lines: string[] = [];
  lines.push(`# Contract risk report — ${fileName}`);
  lines.push("");
  lines.push(result.document_summary);
  lines.push("");
  lines.push(`Overall severity: **${result.overall_severity}**`);
  lines.push(`Flagged clauses: ${result.clauses.length}`);
  lines.push("");
  result.clauses.forEach((c, i) => {
    lines.push(`## Clause ${i + 1}: ${c.clause_type} (${c.severity})`);
    lines.push("");
    lines.push("**Snippet:**");
    lines.push("");
    lines.push("> " + c.snippet);
    lines.push("");
    lines.push("**Plain English:**");
    lines.push("");
    lines.push(c.plain_english);
    lines.push("");
    lines.push("**Suggested rewrite:**");
    lines.push("");
    lines.push(c.suggested_rewrite);
    lines.push("");
    lines.push("**Negotiation script:**");
    lines.push("");
    lines.push(c.negotiation_script);
    lines.push("");
    lines.push("---");
    lines.push("");
  });
  const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `counsel-ai-report-${fileName.replace(/\.pdf$/i, "")}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportPdf(result: AnalysisResult, fileName: string) {
  // The export route returns HTML; open it in a new tab so the user can
  // print-to-PDF with full control over paper size and margins.
  const form = document.createElement("form");
  form.method = "POST";
  form.action = "/api/export";
  form.target = "_blank";
  const addField = (name: string, value: string) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  };
  addField("result", JSON.stringify(result));
  addField("fileName", fileName);
  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
}
