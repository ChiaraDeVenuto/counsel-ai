import Link from "next/link";
import { FileText, Shield, Zap, Lock } from "lucide-react";

const samples = [
  {
    id: "nda",
    title: "Mutual NDA — Tech Startup",
    description: "Standard mutual NDA with an overbroad confidentiality clause that prevents portfolio display.",
    severity: "Medium",
    severityColor: "bg-amber-100 text-amber-800",
  },
  {
    id: "freelance",
    title: "Freelance Agreement — Broad IP Assignment",
    description: "Freelance contract with an IP assignment clause that captures pre-existing work and portfolio pieces.",
    severity: "High",
    severityColor: "bg-red-100 text-red-800",
  },
  {
    id: "employment",
    title: "Employment Offer — 12-Month Non-Compete",
    description: "Employment offer letter with a 12-month non-compete and a one-sided indemnification clause.",
    severity: "High",
    severityColor: "bg-red-100 text-red-800",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-16 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
          <Shield className="h-4 w-4" />
          Counsel AI
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Sign contracts you actually understand.
        </h1>
        <p className="mt-6 text-pretty text-lg text-slate-600">
          Upload a contract. Get a risk heatmap, a plain-English explanation, a suggested fair rewrite, and a negotiation script you can paste back. Under a minute.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/upload" className="btn-primary px-6 py-3 text-base">
            <FileText className="h-5 w-5" />
            Analyze a contract
          </Link>
          <a href="#samples" className="btn-outline px-6 py-3 text-base">
            Try a sample
          </a>
        </div>
      </header>

      <section className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="card p-6">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-100">
            <Lock className="h-5 w-5 text-brand-700" />
          </div>
          <h3 className="mb-2 text-base font-semibold text-slate-900">Privacy by design</h3>
          <p className="text-sm text-slate-600">
            PDF parsing runs in your browser. The document never leaves your machine. Only segmented text goes to the model.
          </p>
        </div>
        <div className="card p-6">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-100">
            <Zap className="h-5 w-5 text-brand-700" />
          </div>
          <h3 className="mb-2 text-base font-semibold text-slate-900">Actionable, not decorative</h3>
          <p className="text-sm text-slate-600">
            Every flagged clause comes with a severity, a plain-English explanation, a fair rewrite, and the words to send back.
          </p>
        </div>
        <div className="card p-6">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-100">
            <Shield className="h-5 w-5 text-brand-700" />
          </div>
          <h3 className="mb-2 text-base font-semibold text-slate-900">Severity anchored in reality</h3>
          <p className="text-sm text-slate-600">
            Risk is scored against documented legal consequences, not sentiment. Six categories, scored independently.
          </p>
        </div>
      </section>

      <section id="samples" className="mb-16">
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Try it on a sample contract</h2>
        <p className="mb-8 text-slate-600">No upload needed. Pick one of three sample documents built into the app.</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {samples.map((s) => (
            <Link
              key={s.id}
              href={`/review?sample=${s.id}`}
              className="card group p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between">
                <FileText className="h-5 w-5 text-slate-400" />
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${s.severityColor}`}>
                  {s.severity}
                </span>
              </div>
              <h3 className="mb-2 text-sm font-semibold text-slate-900 group-hover:text-brand-700">
                {s.title}
              </h3>
              <p className="text-xs text-slate-500">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-brand-200 bg-brand-50 p-8">
        <h2 className="mb-3 text-xl font-bold text-brand-900">How it works</h2>
        <ol className="grid grid-cols-1 gap-4 text-sm text-slate-700 sm:grid-cols-4">
          <li>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-700">Step 1</span>
            Drag a PDF into the browser. Parsing runs locally with pdf.js.
          </li>
          <li>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-700">Step 2</span>
            Segmented text goes to the model under a strict JSON schema.
          </li>
          <li>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-700">Step 3</span>
            Review the risk heatmap and per-clause cards.
          </li>
          <li>
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-700">Step 4</span>
            Export a negotiation report and send it back.
          </li>
        </ol>
      </section>

      <footer className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
        <p>
          Counsel AI is a first-pass review tool, not a lawyer. It catches common clause patterns and explains them in plain English. It does not replace legal advice for high-stakes contracts.
        </p>
        <p className="mt-2">Built by ChiaraDev · Ghanex End-Of-Year Buildathon 2026 · MIT License</p>
      </footer>
    </main>
  );
}
