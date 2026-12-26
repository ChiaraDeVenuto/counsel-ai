/**
 * Counsel AI — Bundled clause template store
 *
 * A small, static collection of fair and unfair clause templates. The
 * store ships with the application: no external vector database is
 * required. Community contributions are welcome via pull request.
 *
 * The store is queried at analysis time via retrieveClauseTemplates to
 * anchor the model's suggested_rewrite field in real language rather
 * than generic paraphrase.
 */

import { RiskCategory } from "@/lib/ai/schema";

export interface ClauseTemplate {
  category: RiskCategory;
  severity: "high" | "medium" | "low";
  /** The clause language itself, verbatim or lightly paraphrased. */
  text: string;
  /** Why this template is fair or unfair, in one sentence. */
  rationale: string;
}

export const CLAUSE_TEMPLATES: ClauseTemplate[] = [
  {
    category: "ip_assignment",
    severity: "high",
    text: "The Contractor hereby assigns to the Company all right, title and interest in any work product created during the term of this Agreement, including pre-existing materials and intellectual property developed prior to the Effective Date.",
    rationale: "Captures pre-existing work and IP, not just engagement-specific output. Strips portfolio rights.",
  },
  {
    category: "ip_assignment",
    severity: "low",
    text: "The Contractor retains ownership of all pre-existing intellectual property. Work product created specifically for the Company under this Agreement is assigned to the Company on a work-for-hire basis, with a non-exclusive license granted back to the Contractor for portfolio display.",
    rationale: "Fair carve-out: pre-existing IP protected, engagement work assigned, portfolio display right retained.",
  },
  {
    category: "non_compete_non_solicit",
    severity: "high",
    text: "For a period of twelve (12) months following termination of this Agreement, the Contractor shall not, directly or indirectly, engage in any business competitive with the Company anywhere in the world, and shall not solicit any client or employee of the Company.",
    rationale: "Global scope, 12-month duration, blanket restriction on engaging in the signer's own occupation.",
  },
  {
    category: "non_compete_non_solicit",
    severity: "low",
    text: "For a period of six (6) months following termination, the Contractor shall not solicit clients of the Company with whom the Contractor had direct contact during the final three months of the engagement. This restriction does not apply to general industry work or to clients acquired through independent channels.",
    rationale: "Narrow: 6 months, specific clients, no blanket non-compete on the signer's occupation.",
  },
  {
    category: "automatic_renewal",
    severity: "high",
    text: "This Agreement shall automatically renew for successive one-year terms unless either party provides written notice of non-renewal at least ninety (90) days prior to the end of the then-current term. Early termination by the Client shall incur a termination fee equal to three months of fees.",
    rationale: "90-day notice window is easy to miss, 1-year auto-renewal locks the signer in, kill fee is punitive.",
  },
  {
    category: "automatic_renewal",
    severity: "low",
    text: "This Agreement renews for successive monthly terms. Either party may cancel at any time with 30 days written notice. No termination fee applies to cancellations with proper notice.",
    rationale: "Monthly renewal, short notice, no kill fee. Signer can exit cleanly.",
  },
  {
    category: "liability_indemnification",
    severity: "high",
    text: "The Contractor shall indemnify, defend and hold harmless the Company from and against any and all claims, damages, losses and expenses, including attorneys' fees, arising out of or related to the Contractor's performance under this Agreement, without limitation as to amount.",
    rationale: "Unlimited indemnification, one-sided, no carve-out for the Company's own negligence.",
  },
  {
    category: "liability_indemnification",
    severity: "low",
    text: "Each party shall indemnify the other for third-party claims arising from its own negligent acts or omissions, up to an aggregate cap equal to the total fees paid under this Agreement in the preceding twelve months. Neither party is liable for indirect or consequential damages.",
    rationale: "Mutual indemnification, capped at fees paid, mutual waiver of consequential damages.",
  },
  {
    category: "payment_termination",
    severity: "high",
    text: "Invoices are payable within ninety (90) days of receipt. The Company may terminate this Agreement at any time, with or without cause, upon seven (7) days written notice. No kill fee or termination compensation is payable to the Contractor.",
    rationale: "90-day payment terms, unilateral termination with 7-day notice, no kill fee.",
  },
  {
    category: "payment_termination",
    severity: "low",
    text: "Invoices are payable within fifteen (15) days of receipt. Either party may terminate for cause with 30 days written notice and opportunity to cure. Termination for convenience by the Company requires payment of a kill fee equal to the work performed plus 25% of the remaining engagement value.",
    rationale: "15-day payment, mutual cure period, kill fee protects the Contractor.",
  },
  {
    category: "data_confidentiality",
    severity: "high",
    text: "The Contractor shall hold all information of the Company in confidence indefinitely. Confidential Information includes any information relating to the Company's business, including the existence of this engagement. The Contractor may not reference the Company or the work performed in any portfolio, case study or public communication.",
    rationale: "Indefinite confidentiality, broad definition, no portfolio display exception. Prevents the Contractor from referencing the work ever again.",
  },
  {
    category: "data_confidentiality",
    severity: "low",
    text: "Confidential Information is limited to non-public information marked as confidential or reasonably identifiable as such. Confidentiality obligations expire three (3) years after termination. The Contractor may reference the engagement and display work product in a portfolio, subject to removal of Confidential Information.",
    rationale: "Narrow definition, time-limited, portfolio display right preserved.",
  },
];
