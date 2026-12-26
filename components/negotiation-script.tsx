"use client";

import { useState } from "react";
import type { ClauseRisk } from "@/lib/ai/schema";
import { SeverityBadge } from "@/components/severity-badge";
import { Copy, Check } from "lucide-react";

const CATEGORY_LABELS: Record<ClauseRisk["clause_type"], string> = {
  ip_assignment: "Intellectual property assignment",
  non_compete_non_solicit: "Non-compete / non-solicit",
  automatic_renewal: "Automatic renewal",
  liability_indemnification: "Liability / indemnification",
  payment_termination: "Payment / termination",
  data_confidentiality: "Data / confidentiality",
};

export function NegotiationScript({
  clause,
  index,
}: {
  clause: ClauseRisk;
  index: number;
}) {
  const [copied, setCopied] = useState(false);

  const copyScript = async () => {
    const text = `${clause.negotiation_script}\n\nProposed language:\n${clause.suggested_rewrite}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be blocked
    }
  };

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Clause {index + 1}
          </span>
          <SeverityBadge severity={clause.severity} />
          <span className="text-sm font-medium text-slate-700">
            {CATEGORY_LABELS[clause.clause_type]}
          </span>
        </div>
        <button
          onClick={copyScript}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-700 hover:text-brand-900"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy script"}
        </button>
      </div>
      <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">
        {clause.negotiation_script}
      </p>
    </div>
  );
}
