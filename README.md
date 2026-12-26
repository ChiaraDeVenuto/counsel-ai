# Counsel AI

> AI-powered contract risk analyzer for freelancers, students and small businesses who sign agreements they cannot afford to have reviewed.

![Track](https://img.shields.io/badge/track-AI%20%26%20Generative%20AI-0f766e?style=flat-square)
![Stack](https://img.shields.io/badge/stack-Next.js%2014%20%2B%20TypeScript-0f172a?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-0f766e?style=flat-square)
![Status](https://img.shields.io/badge/status-MVP-0f766e?style=flat-square)

**Team:** ChiaraDev
**Competition:** Ghanex End-Of-Year Buildathon 2026, Final Round

---

## What it does

Counsel AI reads a contract in under a minute, flags the clauses that quietly cost money or rights, and writes a plain-English explanation plus a counter-proposal the user can paste back to the other side.

For every flagged clause, the application returns:

- **clause type** (one of six risk categories)
- **severity** (high, medium, low)
- **plain-English explanation** of what the signer is giving up
- **suggested fair rewrite** the user can counter-propose
- **negotiation script** ready to paste into a reply email

The user leaves the session with a negotiation playbook, not a vague summary.

## Why it exists

Freelancers, students and small operators sign NDAs, freelance contracts, lease agreements and offer letters without legal review. The cost of a 30-minute lawyer consultation is higher than the value of the contract itself, so the document gets signed unread. The risk is asymmetric: a single IP assignment clause can hand over ownership of every future idea, a non-compete can lock someone out of their industry for a year, an automatic renewal can bind them to a vendor they no longer want.

Existing contract-analysis products sit at enterprise price points and target procurement teams reviewing vendor agreements by the thousand. They are not designed for the individual signer who has one document, no budget and ten minutes.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  PRESENTATION  Next.js 14 App Router, React 18, Tailwind    │
│                shadcn/ui, TanStack Query, Zustand           │
└─────────────────────────────────────────────────────────────┘
                              ▲
┌─────────────────────────────────────────────────────────────┐
│  PARSING       pdf.js runs in the browser                  │
│                Document text never leaves the client        │
│                Privacy by design                            │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  ANALYSIS      Vercel AI SDK + OpenAI gpt-4o-mini           │
│                Strict JSON schema via function calling     │
│                Streaming responses                         │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  KNOWLEDGE     Bundled clause template store                │
│                Fair and unfair clause examples             │
│                RAG at analysis time, no external vector DB  │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  EXPORT        Server route on Next.js edge runtime         │
│                Generates PDF negotiation report             │
│                Markdown export is fully client-side         │
└─────────────────────────────────────────────────────────────┘
```

## Risk categories

| Category | What goes wrong if missed |
|---|---|
| Intellectual property assignment | Broad assignment strips portfolio rights and pre-existing IP ownership |
| Non-compete and non-solicit | Locks the signer out of their industry or their client list for months or years |
| Automatic renewal | Binds the signer to a vendor or lease they no longer want, often with penalty for early exit |
| Liability and indemnification | Shifts disproportionate risk onto the weaker party, sometimes unlimited |
| Payment terms and termination | Late payment, kill fees, unilateral termination rights |
| Data and confidentiality | Overbroad NDAs that prevent portfolio display or future work in the same domain |

## Sample output

```json
{
  "clause_type": "ip_assignment",
  "severity": "high",
  "snippet": "The Contractor hereby assigns to the Company all right, title and interest in any work product created during the term of this Agreement, including pre-existing materials...",
  "plain_english": "This clause hands over ownership of everything you create during the contract, including work you built before signing. Your portfolio pieces and side projects could become the company's property.",
  "suggested_rewrite": "The Contractor retains ownership of all pre-existing intellectual property. Work product created specifically for the Company under this Agreement is assigned to the Company on a work-for-hire basis, with a non-exclusive license granted back to the Contractor for portfolio display.",
  "negotiation_script": "I can agree to assign work product created specifically for this engagement, but I need to carve out pre-existing IP and retain a portfolio display right. Here is the language I would propose."
}
```

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| AI | Vercel AI SDK, OpenAI gpt-4o-mini |
| PDF parsing | pdf.js (client-side) |
| State | TanStack Query, Zustand |
| Document viewer | react-pdf with custom highlight overlay |
| Export | react-pdf renderer |
| Deployment | Vercel (edge runtime for export route) |
| CI | GitHub Actions: typecheck, lint, build |

## Getting started

### Prerequisites

- Node.js 18.17 or newer
- An OpenAI API key with access to gpt-4o-mini

### Install

```bash
git clone https://github.com/ChiaraDeVenuto/counsel-ai.git
cd counsel-ai
npm install
```

### Configure

```bash
cp .env.example .env.local
# Open .env.local and add your OpenAI API key
```

### Run

```bash
npm run dev
# Open http://localhost:3000
```

### Build

```bash
npm run build
npm run start
```

## Project structure

```
counsel-ai/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # Streaming analysis endpoint
│   ├── api/
│   │   └── export/
│   │       └── route.ts          # PDF report generation (edge runtime)
│   ├── upload/
│   │   └── page.tsx              # Upload and parse flow
│   ├── review/
│   │   └── page.tsx              # Risk dashboard and document viewer
│   ├── layout.tsx
│   └── page.tsx                  # Landing page with sample library
├── components/
│   ├── ui/                      # shadcn/ui primitives
│   ├── upload-dropzone.tsx
│   ├── document-viewer.tsx       # react-pdf with highlight overlay
│   ├── risk-card.tsx
│   ├── severity-badge.tsx
│   └── negotiation-script.tsx
├── lib/
│   ├── pdf/
│   │   └── parse-client.ts       # pdf.js wrapper, runs in browser
│   ├── ai/
│   │   ├── schema.ts             # Zod schema for risk output
│   │   ├── prompts.ts            # System prompt for the model
│   │   └── analyze.ts            # Vercel AI SDK call
│   ├── clauses/
│   │   ├── templates.ts          # Bundled fair and unfair clause store
│   │   └── retrieve.ts           # RAG retrieval over the bundled store
│   └── export/
│       └── report.ts             # PDF report generation
├── samples/
│   ├── nda-tech-startup.pdf      # Sample NDA with overbroad confidentiality
│   ├── freelance-agreement.pdf   # Sample with broad IP assignment
│   └── employment-offer.pdf      # Sample with 12-month non-compete
├── tests/
│   └── schema.test.ts            # Schema validation tests
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── LICENSE
└── README.md
```

## Live demo

A deployed instance is available at `counsel-ai.vercel.app`. The landing page loads a sample NDA from the built-in library, so a reviewer can see the full flow in under a minute without uploading a document.

## Roadmap

| Phase | Scope |
|---|---|
| Comparison mode | Upload two contract versions and see what changed in terms of risk |
| Jurisdiction awareness | Detect governing law clause and adjust severity scoring against jurisdiction-specific standards |
| Clause library growth | Open the template store to community contributions via pull requests |
| Local model option | Offer in-browser inference via a small local model for users who cannot send text to an external API |
| Account history | Opt-in storage of past analyses for returning users |

## Limitations

Counsel AI is a first-pass review tool, not a lawyer. It catches common clause patterns and explains them in plain English. It does not replace legal advice for high-stakes contracts. The negotiation scripts are starting points, not legal opinions. The model can miss clauses that are unusual or creatively drafted. The user remains responsible for what they sign.

## License

MIT. See `LICENSE`.

## Contributing

Pull requests welcome, especially for the clause template library. Open an issue first to discuss what you want to add.

---

*This project was developed with the assistance of generative AI tools for research, structuring and content generation. Final content, architecture decisions and code have been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).*
