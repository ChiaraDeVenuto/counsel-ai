/**
 * Counsel AI — Sample contracts library
 *
 * Three synthetic sample contracts built into the app so a reviewer can
 * verify the full flow in under a minute without uploading a document.
 *
 * Each sample contains pre-segmented text: the parser heuristic is not
 * needed because the segments are already split. This lets the demo
 * flow run end-to-end on a static asset.
 */

export interface SampleContract {
  id: string;
  title: string;
  segments: string[];
}

export const sampleContracts: Record<string, SampleContract> = {
  nda: {
    id: "nda",
    title: "Mutual NDA — Tech Startup",
    segments: [
      "MUTUAL NON-DISCLOSURE AGREEMENT. This Mutual Non-Disclosure Agreement (the \"Agreement\") is entered into between TechStart Inc., a Delaware corporation (\"Company\"), and the undersigned (\"Recipient\").",
      "1. Purpose. The parties wish to explore a potential business relationship and may disclose confidential information to each other for that purpose.",
      "2. Confidential Information. Confidential Information means any information relating to the Company's business, including the existence of this engagement, any technical specifications, business plans, customer lists, and any other information that is marked as confidential or reasonably identifiable as such.",
      "3. Obligations. The Recipient shall hold all Confidential Information in confidence indefinitely. The Recipient may not reference the Company or the work performed in any portfolio, case study, resume, or public communication, in any form, at any time, without prior written consent.",
      "4. Exclusions. The obligations above do not apply to information that is publicly available at the time of disclosure or becomes publicly available through no fault of the Recipient.",
      "5. Term. This Agreement shall remain in effect for a period of ten (10) years from the Effective Date.",
      "6. Return of Materials. Upon request, the Recipient shall return or destroy all Confidential Information within thirty (30) days.",
      "7. Governing Law. This Agreement shall be governed by the laws of the State of Delaware.",
    ],
  },
  freelance: {
    id: "freelance",
    title: "Freelance Agreement — Broad IP Assignment",
    segments: [
      "FREELANCE SERVICES AGREEMENT. This Agreement is entered into between ClientCo LLC (\"Company\") and the Contractor (\"Contractor\").",
      "1. Services. The Contractor shall provide software development services to the Company as described in the Statement of Work attached hereto.",
      "2. Compensation. The Company shall pay the Contractor the fees set forth in the Statement of Work. Invoices are payable within ninety (90) days of receipt.",
      "3. Intellectual Property. The Contractor hereby assigns to the Company all right, title and interest in any work product created during the term of this Agreement, including pre-existing materials, prior portfolio pieces, and intellectual property developed prior to the Effective Date, whether or not related to this engagement.",
      "4. Termination. The Company may terminate this Agreement at any time, with or without cause, upon seven (7) days written notice. No kill fee or termination compensation is payable to the Contractor. The Contractor may not terminate this Agreement for convenience during the term.",
      "5. Indemnification. The Contractor shall indemnify, defend and hold harmless the Company from and against any and all claims, damages, losses and expenses, including attorneys' fees, arising out of or related to the Contractor's performance under this Agreement, without limitation as to amount.",
      "6. Non-Solicit. For a period of twelve (12) months following termination, the Contractor shall not solicit any client or employee of the Company, anywhere in the world.",
      "7. Governing Law. This Agreement shall be governed by the laws of the State of California.",
    ],
  },
  employment: {
    id: "employment",
    title: "Employment Offer — 12-Month Non-Compete",
    segments: [
      "OFFER OF EMPLOYMENT. This letter sets forth the terms of your employment with NewCorp Inc. (\"Company\").",
      "1. Position. You will be employed as a Software Engineer, reporting to the VP of Engineering.",
      "2. Compensation. Your annual base salary will be $85,000, paid bi-weekly. You will be eligible for an annual bonus of up to 10% of base salary, at the Company's sole discretion.",
      "3. At-Will Employment. Your employment is at-will. Either party may terminate the employment at any time, with or without cause or notice. Upon termination by the Company without cause, you will receive no severance.",
      "4. Non-Compete. For a period of twelve (12) months following the termination of your employment, for any reason, you shall not, directly or indirectly, engage in any business competitive with the Company anywhere in the world, and shall not solicit any client or employee of the Company.",
      "5. Inventions Assignment. You hereby assign to the Company all right, title and interest in any inventions, ideas, or works of authorship made or conceived by you at any time during your employment, whether or not on Company time, whether or not related to the Company's business, including pre-existing inventions listed on Exhibit A.",
      "6. Arbitration. Any dispute arising out of your employment shall be resolved by binding arbitration in San Francisco, California, before a single arbitrator. You waive the right to participate in any class or collective action.",
      "7. Acceptance. Please sign and return this letter to indicate your acceptance. This offer will expire if not accepted within 48 hours of receipt.",
    ],
  },
};
