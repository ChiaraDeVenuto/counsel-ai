"use client";

import { useState } from "react";
import type { ClauseRisk } from "@/lib/ai/schema";
import { SeverityBadge } from "@/components/severity-badge";
import { cn } from "@/components/ui/cn";
import { ChevronDown, Quote } from "lucide-react";

const CATEGORY_LABELS: Record<ClauseRisk["clause_type"], string> = {
  ip_assignment: "Intellectual property assignment",
  non_compete_non_solicit: "Non-compete / non-solicit",
  automatic_renewal: "Automatic renewal",
  liability_indemnification: "Liability / indemnification",
  payment_termination: "Payment / termination",
  data_confidentiality: "Data / confidentiality",
};

export function RiskCard({
  clause,
  index,
  active,
  onClick,
}: {
  clause: ClauseRisk;
  index: number;
  active: boolean;
  onClick: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyRewrite = async () => {
    try {
      await navigator.clipboard.writeText(clause.suggested_rewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be blocked
    }
  };

  return (
    <div
      className={cn(
        "card overflow-hidden transition-shadow",
        active && "ring-2 ring-brand-500"
      )}
    >
      <button
        onClick={onClick}
        className="flex w-full items-start justify-between gap-3 p-5 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Clause {index + 1}
            </span>
            <SeverityBadge severity={clause.severity} />
          </div>
          <h3 className="text-sm font-semibold text-slate-900">
            {CATEGORY_LABELS[clause.clause_type]}
          </h3>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 flex-shrink-0 text-slate-400 transition-transform",
            active && "rotate-180"
          )}
        />
      </button>

      {active && (
        <div className="border-t border-slate-200 p-5">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Quote className="h-3.5 w-3.5" />
              Snippet from the contract
            </div>
            <blockquote className="border-l-2 border-slate-300 pl-3 text-sm italic text-slate-700">
              {clause.snippet}
            </blockquote>
          </div>

          <div className="mb-5">
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Plain English
            </h4>
            <p className="text-sm text-slate-800">{clause.plain_english}</p>
          </div>

          <div className="mb-5">
            <div className="mb-1 flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Suggested fair rewrite
              </h4>
              <button
                onClick={copyRewrite}
                className="text-xs font-medium text-brand-700 hover:text-brand-900"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="rounded-md bg-brand-50 p-3 text-sm text-slate-800">
              {clause.suggested_rewrite}
            </p>
          </div>

          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Negotiation script
            </h4>
            <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-800">
              {clause.negotiation_script}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
