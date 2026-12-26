/**
 * Counsel AI — Risk analysis schema
 *
 * The schema is enforced at three layers:
 * 1. Zod schema on the client (compile-time and runtime validation)
 * 2. JSON Schema exported to OpenAI function calling (forces the model
 *    to respond in the exact shape)
 * 3. Runtime validation on the parsed streaming response
 *
 * Adding a new risk category requires updating:
 * - RiskCategory enum below
 * - CLAUSE_CATEGORY_DESCRIPTIONS in prompts.ts
 * - At least one fair-clause template in clauses/templates.ts
 */

import { z } from "zod";

export const RISK_CATEGORIES = [
  "ip_assignment",
  "non_compete_non_solicit",
  "automatic_renewal",
  "liability_indemnification",
  "payment_termination",
  "data_confidentiality",
] as const;

export type RiskCategory = (typeof RISK_CATEGORIES)[number];

export const SEVERITY_LEVELS = ["high", "medium", "low"] as const;

export type Severity = (typeof SEVERITY_LEVELS)[number];

/**
 * A single flagged clause returned by the model.
 * The schema is the contract between the model and the UI.
 */
export const ClauseRiskSchema = z.object({
  clause_type: z.enum(RISK_CATEGORIES),
  severity: z.enum(SEVERITY_LEVELS),
  snippet: z
    .string()
    .min(20)
    .max(2000)
    .describe("Verbatim snippet from the contract text that triggered the flag"),
  plain_english: z
    .string()
    .min(40)
    .max(1200)
    .describe(
      "One-paragraph explanation written for a non-lawyer. State the practical consequence: what the signer gives up, what they are exposed to, what happens if things go wrong. Avoid hedging language."
    ),
  suggested_rewrite: z
    .string()
    .min(40)
    .max(2000)
    .describe(
      "Balanced alternative clause language. Preserve the legitimate intent of the counterparty while removing the overreach. Not a generic template: adapt to the specific language of the original clause."
    ),
  negotiation_script: z
    .string()
    .min(40)
    .max(800)
    .describe(
      "Short script the user can paste into a reply email to the counterparty. State what the user can agree to, what they need carved out, and reference the suggested rewrite."
    ),
});

export type ClauseRisk = z.infer<typeof ClauseRiskSchema>;

/**
 * Full analysis result returned by the model for one document.
 * `clauses` is an array: a single contract typically contains 3 to 8 flags.
 */
export const AnalysisResultSchema = z.object({
  document_summary: z
    .string()
    .min(40)
    .max(600)
    .describe("Two-sentence summary of the document type and overall risk posture"),
  clauses: z.array(ClauseRiskSchema).min(0).max(15),
  overall_severity: z.enum(SEVERITY_LEVELS).describe("Highest severity across all flagged clauses"),
});

export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

/**
 * JSON Schema exported for OpenAI function calling.
 * The model is forced to respond inside this envelope.
 */
export const analysisFunctionSchema = {
  name: "analyze_contract",
  description:
    "Analyze a contract for risky clauses. Return structured risk objects with severity, plain-English explanation, suggested fair rewrite, and negotiation script.",
  parameters: {
    type: "object",
    properties: {
      document_summary: {
        type: "string",
        description: "Two-sentence summary of the document type and overall risk posture",
      },
      clauses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            clause_type: {
              type: "string",
              enum: RISK_CATEGORIES,
            },
            severity: {
              type: "string",
              enum: SEVERITY_LEVELS,
            },
            snippet: {
              type: "string",
              description: "Verbatim snippet from the contract text that triggered the flag",
            },
            plain_english: {
              type: "string",
              description:
                "One-paragraph explanation written for a non-lawyer. State the practical consequence.",
            },
            suggested_rewrite: {
              type: "string",
              description:
                "Balanced alternative clause language. Preserve the legitimate intent of the counterparty while removing the overreach.",
            },
            negotiation_script: {
              type: "string",
              description:
                "Short script the user can paste into a reply email to the counterparty.",
            },
          },
          required: [
            "clause_type",
            "severity",
            "snippet",
            "plain_english",
            "suggested_rewrite",
            "negotiation_script",
          ],
          additionalProperties: false,
        },
      },
      overall_severity: {
        type: "string",
        enum: SEVERITY_LEVELS,
      },
    },
    required: ["document_summary", "clauses", "overall_severity"],
    additionalProperties: false,
  },
} as const;
