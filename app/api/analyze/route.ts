/**
 * Counsel AI — Analysis route (Next.js Route Handler, edge runtime)
 *
 * Receives segmented contract text from the client. The contract text is
 * parsed client-side with pdf.js: this route never receives the original
 * PDF, only the segmented text after explicit user consent.
 *
 * Returns a single JSON AnalysisResult. Streaming is omitted for demo
 * simplicity and reliability.
 */

import { createOpenAI } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { AnalysisResultSchema, analysisFunctionSchema } from "@/lib/ai/schema";
import { SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { retrieveClauseTemplates } from "@/lib/clauses/retrieve";
import { sampleResults } from "@/lib/samples/results";

export const runtime = "edge";

export async function POST(req: Request) {
  let body: { segments?: string[]; documentType?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { segments, documentType } = body;
  if (!Array.isArray(segments) || segments.length === 0) {
    return Response.json({ error: "segments must be a non-empty array" }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    // No API key configured. Fall back to static sample results if the
    // documentType is a known sample, otherwise return an error.
    if (documentType && documentType in sampleResults) {
      return Response.json(sampleResults[documentType]);
    }
    return Response.json(
      { error: "OPENAI_API_KEY is not configured. Set it in .env.local or Vercel environment variables." },
      { status: 500 }
    );
  }

  const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });

  // RAG retrieval: pull the closest fair-clause templates for in-context anchoring.
  const context = retrieveClauseTemplates(segments);

  try {
    const result = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: AnalysisResultSchema,
      schemaName: analysisFunctionSchema.name,
      schemaDescription: analysisFunctionSchema.description,
      system: SYSTEM_PROMPT,
      prompt: `Document type: ${documentType ?? "unspecified"}

Reference fair-clause templates (use these to anchor the suggested_rewrite field in real language):
${context}

Contract segments to analyze:
${segments.map((s: string, i: number) => `[Segment ${i + 1}]\n${s}`).join("\n\n")}`,
      temperature: 0.2,
    });

    return Response.json(result.object);
  } catch (e) {
    // Fallback: if the documentType is a known sample, return the static
    // pre-built result. This keeps the demo flow working even when the
    // API key is not configured or the call fails for any reason.
    if (documentType && documentType in sampleResults) {
      return Response.json(sampleResults[documentType]);
    }
    const message = e instanceof Error ? e.message : "Analysis failed";
    return Response.json({ error: message }, { status: 500 });
  }
}
