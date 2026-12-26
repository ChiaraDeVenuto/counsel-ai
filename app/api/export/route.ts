/**
 * Counsel AI — Export route (Next.js Route Handler, edge runtime)
 *
 * Generates a PDF negotiation report from the structured risk objects.
 * Receives only the structured JSON output, never the original PDF.
 */

export const runtime = "edge";

const SEVERITY_LABEL: Record<string, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

const CATEGORY_LABEL: Record<string, string> = {
  ip_assignment: "Intellectual property assignment",
  non_compete_non_solicit: "Non-compete / non-solicit",
  automatic_renewal: "Automatic renewal",
  liability_indemnification: "Liability / indemnification",
  payment_termination: "Payment / termination",
  data_confidentiality: "Data / confidentiality",
};

interface ClauseRisk {
  clause_type: string;
  severity: string;
  snippet: string;
  plain_english: string;
  suggested_rewrite: string;
  negotiation_script: string;
}

interface AnalysisResult {
  document_summary: string;
  clauses: ClauseRisk[];
  overall_severity: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHtml(result: AnalysisResult, fileName: string): string {
  const clausesHtml = result.clauses
    .map((c, i) => {
      const sevColor =
        c.severity === "high" ? "#dc2626" : c.severity === "medium" ? "#d97706" : "#2563eb";
      const sevBg =
        c.severity === "high" ? "#fee2e2" : c.severity === "medium" ? "#fef3c7" : "#dbeafe";
      return `
      <div style="margin-bottom: 24px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 6px; border-left: 4px solid ${sevColor};">
        <div style="margin-bottom: 8px;">
          <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">Clause ${i + 1}</span>
          <span style="display: inline-block; margin-left: 8px; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; background: ${sevBg}; color: ${sevColor};">${SEVERITY_LABEL[c.severity] ?? c.severity}</span>
        </div>
        <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #0f172a;">${CATEGORY_LABEL[c.clause_type] ?? c.clause_type}</h3>
        <div style="margin-bottom: 12px;">
          <div style="font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Snippet</div>
          <blockquote style="margin: 0; padding: 8px 12px; border-left: 3px solid #cbd5e1; background: #f8fafc; font-size: 12px; color: #334155; font-style: italic;">${escapeHtml(c.snippet)}</blockquote>
        </div>
        <div style="margin-bottom: 12px;">
          <div style="font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Plain English</div>
          <p style="margin: 0; font-size: 12px; color: #1f2937; line-height: 1.5;">${escapeHtml(c.plain_english)}</p>
        </div>
        <div style="margin-bottom: 12px;">
          <div style="font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Suggested fair rewrite</div>
          <p style="margin: 0; padding: 8px 12px; background: #f0fdfa; border-radius: 4px; font-size: 12px; color: #1f2937; line-height: 1.5;">${escapeHtml(c.suggested_rewrite)}</p>
        </div>
        <div>
          <div style="font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Negotiation script</div>
          <p style="margin: 0; padding: 8px 12px; background: #f8fafc; border-radius: 4px; font-size: 12px; color: #1f2937; line-height: 1.5;">${escapeHtml(c.negotiation_script)}</p>
        </div>
      </div>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Counsel AI — Negotiation report</title>
<style>
  @page { size: A4 portrait; margin: 20mm; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #0f172a; line-height: 1.5; font-size: 12pt; }
  h1 { font-size: 22pt; margin: 0 0 4mm 0; color: #0f766e; }
  h2 { font-size: 14pt; margin: 8mm 0 4mm 0; color: #0f172a; }
  .meta { color: #64748b; font-size: 11pt; margin-bottom: 8mm; }
  .summary { padding: 4mm; background: #f0fdfa; border-left: 4px solid #0f766e; border-radius: 2mm; margin-bottom: 8mm; font-size: 12pt; }
  .overall { margin-bottom: 8mm; }
</style>
</head>
<body>
  <h1>Counsel AI — Negotiation report</h1>
  <div class="meta">Contract: ${escapeHtml(fileName)}</div>
  <div class="summary">${escapeHtml(result.document_summary)}</div>
  <div class="overall">
    <strong>Overall severity:</strong>
    <span style="padding: 2px 8px; border-radius: 12px; font-size: 11pt; font-weight: 600; background: ${result.overall_severity === "high" ? "#fee2e2" : result.overall_severity === "medium" ? "#fef3c7" : "#dbeafe"}; color: ${result.overall_severity === "high" ? "#dc2626" : result.overall_severity === "medium" ? "#d97706" : "#2563eb"};">
      ${SEVERITY_LABEL[result.overall_severity] ?? result.overall_severity}
    </span>
    &nbsp;·&nbsp; ${result.clauses.length} clause${result.clauses.length === 1 ? "" : "s"} flagged
  </div>
  <h2>Flagged clauses</h2>
  ${clausesHtml || "<p style=\"color: #64748b;\">No high-risk clauses detected. A contract with zero flags is a valid result.</p>"}
  <hr style="margin-top: 12mm; border: none; border-top: 1px solid #cbd5e1;">
  <p style="font-size: 10pt; color: #94a3b8; margin-top: 4mm;">
    Counsel AI is a first-pass review tool, not a lawyer. Generated from structured risk analysis. Built by ChiaraDev for the Ghanex End-Of-Year Buildathon 2026.
  </p>
</body>
</html>`;
}

export async function POST(req: Request) {
  let body: string;
  let result: AnalysisResult;
  let fileName: string;

  const contentType = req.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("application/x-www-form-urlencoded")) {
      body = await req.text();
      const params = new URLSearchParams(body);
      const payload = params.get("result");
      const name = params.get("fileName");
      if (!payload || !name) {
        return new Response("Missing result or fileName", { status: 400 });
      }
      result = JSON.parse(decodeURIComponent(payload)) as AnalysisResult;
      fileName = decodeURIComponent(name);
    } else {
      const json = await req.json();
      result = json.result as AnalysisResult;
      fileName = json.fileName ?? "contract.pdf";
    }
  } catch {
    return new Response("Invalid request body", { status: 400 });
  }

  const html = buildHtml(result, fileName);

  // Return the HTML as a downloadable file. The client can print-to-PDF.
  // This avoids a heavy server-side PDF dependency on the edge runtime.
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="counsel-ai-report-${fileName.replace(/\.pdf$/i, "")}.html"`,
    },
  });
}
