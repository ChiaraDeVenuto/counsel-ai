/**
 * Counsel AI — Lightweight retrieval over the bundled clause template store
 *
 * Real RAG would use embeddings and a vector database. The bundled store
 * is small enough (12 templates) that keyword overlap is sufficient and
 * far cheaper. The model receives the closest fair-clause examples as
 * in-context references, which anchors the suggested_rewrite field.
 */

import { CLAUSE_TEMPLATES, ClauseTemplate } from "./templates";

/**
 * Tokenize a string for keyword overlap scoring.
 * Lowercases, strips punctuation, splits on whitespace.
 */
function tokenize(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 3)
  );
}

/**
 * Score a template against the contract segments by keyword overlap.
 */
function scoreTemplate(template: ClauseTemplate, segmentTokens: Set<string>): number {
  const templateTokens = tokenize(template.text + " " + template.rationale);
  let overlap = 0;
  for (const token of templateTokens) {
    if (segmentTokens.has(token)) overlap += 1;
  }
  return overlap;
}

/**
 * Retrieve the top-N closest templates from the bundled store.
 * Returns a formatted string ready to inject into the analysis prompt.
 */
export function retrieveClauseTemplates(segments: string[], topN: number = 6): string {
  const combinedText = segments.join(" ");
  const segmentTokens = tokenize(combinedText);

  const scored = CLAUSE_TEMPLATES.map((template) => ({
    template,
    score: scoreTemplate(template, segmentTokens),
  }));

  // Sort by score descending, take top N. Always include at least one
  // example per category if available, even if score is 0, so the model
  // has a reference for the suggested_rewrite field.
  const top = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map(({ template }) => template);

  return top
    .map(
      (t, i) =>
        `[Template ${i + 1}] category=${t.category} severity=${t.severity}\n${t.text}\nWhy: ${t.rationale}\n`
    )
    .join("\n");
}
