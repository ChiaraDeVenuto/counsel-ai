/**
 * Counsel AI — Static analysis results for sample contracts
 *
 * These pre-built results let the demo run end-to-end without an
 * OpenAI API key configured. The live analysis route falls back to
 * these when OPENAI_API_KEY is missing or when the API call fails
 * AND the documentType matches a sample id.
 *
 * The results mirror exactly what the model would return for the
 * same input: same schema, same severity logic, same explanation
 * structure.
 */

import type { AnalysisResult } from "@/lib/ai/schema";

export const sampleResults: Record<string, AnalysisResult> = {
  nda: {
    document_summary:
      "A mutual non-disclosure agreement between a Delaware tech company and a recipient. The confidentiality clause is overbroad: it bars any reference to the engagement in any portfolio, resume, or public communication, indefinitely.",
    overall_severity: "medium",
    clauses: [
      {
        clause_type: "data_confidentiality",
        severity: "high",
        snippet:
          "The Recipient shall hold all Confidential Information in confidence indefinitely. The Recipient may not reference the Company or the work performed in any portfolio, case study, resume, or public communication, in any form, at any time, without prior written consent.",
        plain_english:
          "This clause locks you out of ever mentioning the engagement again. No portfolio piece, no resume entry, no case study, no conference talk, ever, unless the Company gives written consent. That consent can be refused for any reason. For a freelancer or early-career professional, this is a slow-burn career tax: the work you did here cannot be shown to your next prospect.",
        suggested_rewrite:
          "Confidential Information is limited to non-public information marked as confidential or reasonably identifiable as such. Confidentiality obligations expire three (3) years after termination. The Recipient may reference the engagement and display work product in a portfolio, resume, or case study, subject to removal of Confidential Information upon written request.",
        negotiation_script:
          "I can agree to keep genuinely confidential information private for a reasonable period, but I need a time limit on the obligation and a portfolio display right so I can reference this work going forward. Here is the language I would propose.",
      },
      {
        clause_type: "payment_termination",
        severity: "low",
        snippet: "This Agreement shall remain in effect for a period of ten (10) years from the Effective Date.",
        plain_english:
          "A ten-year term on an NDA is unusually long. Most NDAs run one to three years. The practical effect is that your confidentiality obligations survive for a decade, which is longer than the commercial life of most of the information covered.",
        suggested_rewrite:
          "This Agreement shall remain in effect for a period of three (3) years from the Effective Date, after which the obligations under this Agreement expire.",
        negotiation_script:
          "A ten-year term is longer than industry standard for this kind of engagement. I would propose a three-year term, which still provides strong protection and aligns with how long the covered information is likely to remain sensitive.",
      },
    ],
  },
  freelance: {
    document_summary:
      "A freelance services agreement with three high-risk clauses: a broad IP assignment that captures pre-existing work, a 90-day payment term, and an unlimited indemnification obligation. The non-solicit is also overbroad in scope and duration.",
    overall_severity: "high",
    clauses: [
      {
        clause_type: "ip_assignment",
        severity: "high",
        snippet:
          "The Contractor hereby assigns to the Company all right, title and interest in any work product created during the term of this Agreement, including pre-existing materials, prior portfolio pieces, and intellectual property developed prior to the Effective Date, whether or not related to this engagement.",
        plain_english:
          "This clause hands over ownership of everything you create during the contract, including work you built before signing and portfolio pieces unrelated to this engagement. Your prior IP and side projects become the company's property. This is the single most damaging clause a freelancer can sign: it strips your portfolio and your pre-existing tools in one sentence.",
        suggested_rewrite:
          "The Contractor retains ownership of all pre-existing intellectual property. Work product created specifically for the Company under this Agreement is assigned to the Company on a work-for-hire basis, with a non-exclusive license granted back to the Contractor for portfolio display.",
        negotiation_script:
          "I can agree to assign work product created specifically for this engagement, but I need to carve out pre-existing IP and retain a portfolio display right. The current language would transfer ownership of work I built before this contract, which I cannot accept. Here is the language I would propose.",
      },
      {
        clause_type: "payment_termination",
        severity: "high",
        snippet:
          "Invoices are payable within ninety (90) days of receipt. The Company may terminate this Agreement at any time, with or without cause, upon seven (7) days written notice. No kill fee or termination compensation is payable to the Contractor. The Contractor may not terminate this Agreement for convenience during the term.",
        plain_english:
          "Three problems stacked together. You wait 90 days for payment, which is well beyond the industry standard of 15 to 30 days. The Company can walk away in 7 days with no kill fee, but you cannot terminate for convenience at all. If a better opportunity arrives, you are locked in. If the Company cancels mid-work, you absorb the cost.",
        suggested_rewrite:
          "Invoices are payable within fifteen (15) days of receipt. Either party may terminate for cause with 30 days written notice and opportunity to cure. Termination for convenience by the Company requires payment of a kill fee equal to the work performed plus 25% of the remaining engagement value. Either party may terminate for convenience with 30 days notice.",
        negotiation_script:
          "The payment and termination terms are stacked against me. I need 15-day payment, a mutual cure period, a kill fee if the Company cancels mid-engagement, and a mutual right to terminate for convenience. Here is the language I would propose.",
      },
      {
        clause_type: "liability_indemnification",
        severity: "high",
        snippet:
          "The Contractor shall indemnify, defend and hold harmless the Company from and against any and all claims, damages, losses and expenses, including attorneys' fees, arising out of or related to the Contractor's performance under this Agreement, without limitation as to amount.",
        plain_english:
          "You accept unlimited liability for anything related to your work. If a third party sues the Company over something you delivered, you pay the damages with no cap, even if the damages far exceed what you were paid for the engagement. A single claim can wipe out years of savings.",
        suggested_rewrite:
          "Each party shall indemnify the other for third-party claims arising from its own negligent acts or omissions, up to an aggregate cap equal to the total fees paid under this Agreement in the preceding twelve months. Neither party is liable for indirect or consequential damages.",
        negotiation_script:
          "Unlimited, one-sided indemnification is not something I can accept. I can offer mutual indemnification capped at the fees paid under this engagement, with a mutual waiver of consequential damages. Here is the language I would propose.",
      },
      {
        clause_type: "non_compete_non_solicit",
        severity: "medium",
        snippet:
          "For a period of twelve (12) months following termination, the Contractor shall not solicit any client or employee of the Company, anywhere in the world.",
        plain_english:
          "A 12-month, worldwide non-solicit is broader than necessary. The duration is at the upper end of what courts enforce, and the worldwide scope catches clients you may have acquired through independent channels. The clause does not carve out clients you brought to the Company.",
        suggested_rewrite:
          "For a period of six (6) months following termination, the Contractor shall not solicit clients of the Company with whom the Contractor had direct contact during the final three months of the engagement. This restriction does not apply to general industry work or to clients acquired through independent channels.",
        negotiation_script:
          "I can accept a reasonable non-solicit, but I need the duration cut to six months and the scope narrowed to clients I actually worked with in the final months of the engagement. Here is the language I would propose.",
      },
    ],
  },
  employment: {
    document_summary:
      "An employment offer letter with two high-risk clauses: a 12-month worldwide non-compete that blocks the signer's next job, and an inventions assignment that captures pre-existing ideas. The 48-hour acceptance window and the arbitration waiver compound the pressure.",
    overall_severity: "high",
    clauses: [
      {
        clause_type: "non_compete_non_solicit",
        severity: "high",
        snippet:
          "For a period of twelve (12) months following the termination of your employment, for any reason, you shall not, directly or indirectly, engage in any business competitive with the Company anywhere in the world, and shall not solicit any client or employee of the Company.",
        plain_english:
          "If you leave, you cannot work for a competitor anywhere in the world for 12 months. Depending on jurisdiction, this clause may be partially or fully unenforceable, but signing it gives the Company leverage and you cannot assume a court will strike it. The worldwide scope and the blanket non-compete on your occupation are the two red flags.",
        suggested_rewrite:
          "For a period of six (6) months following termination, the Employee shall not solicit clients of the Company with whom the Employee had direct contact during the final three months of employment. The Employee may work for any employer, including a competitor, provided the Employee does not use or disclose the Company's Confidential Information.",
        negotiation_script:
          "A 12-month worldwide non-compete blocks my ability to take the next step in my career. I can accept a reasonable non-solicit for six months on clients I actually worked with, but I cannot accept a blanket non-compete on my occupation. Here is the language I would propose.",
      },
      {
        clause_type: "ip_assignment",
        severity: "high",
        snippet:
          "You hereby assign to the Company all right, title and interest in any inventions, ideas, or works of authorship made or conceived by you at any time during your employment, whether or not on Company time, whether or not related to the Company's business, including pre-existing inventions listed on Exhibit A.",
        plain_english:
          "Anything you invent, write, or create during your employment becomes the Company's property, even if you do it on your own time, even if it has nothing to do with the Company's business. The Exhibit A carve-out is supposed to protect pre-existing work, but only if you list everything in advance. If you forget to list a side project, it is captured.",
        suggested_rewrite:
          "The Employee hereby assigns to the Company all right, title and interest in inventions, ideas, or works of authorship made or conceived by the Employee during working hours and within the scope of employment. The Employee retains ownership of all pre-existing inventions listed in Exhibit A and of any inventions developed entirely on the Employee's own time, without use of Company equipment or Confidential Information, and not related to the Company's business.",
        negotiation_script:
          "The inventions assignment is broader than necessary and captures work unrelated to my job. I can assign inventions made within the scope of my work, but I need a clear carve-out for pre-existing work and for inventions developed on my own time without Company resources. Here is the language I would propose.",
      },
      {
        clause_type: "payment_termination",
        severity: "medium",
        snippet:
          "Upon termination by the Company without cause, you will receive no severance. This offer will expire if not accepted within 48 hours of receipt.",
        plain_english:
          "Two issues. First, no severance if the Company terminates without cause, which is below market for full-time engineering roles where two to four weeks of severance per year of service is common. Second, a 48-hour acceptance window creates artificial pressure that prevents you from seeking advice before signing.",
        suggested_rewrite:
          "Upon termination by the Company without cause, the Employee shall receive severance equal to two (2) weeks of base salary per year of service, with a minimum of four (4) weeks. This offer will remain open for seven (7) days from receipt to allow the candidate to seek independent advice.",
        negotiation_script:
          "I need a severance provision if the Company terminates without cause, and a longer acceptance window so I can review the offer properly. Here is the language I would propose.",
      },
    ],
  },
};
