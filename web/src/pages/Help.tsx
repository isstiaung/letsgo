import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Page } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { runbooks } from "@/lib/runbooks";

/** In-app rendering of docs/runbooks. Anyone signed in can read every runbook; the audience chip says who acts. */
export function Help() {
  const { slug } = useParams();
  const current = slug ? runbooks.find((r) => r.slug === slug) : undefined;
  if (slug && !current) return <Page title="Not found"><Link to="/help" className="text-me underline">All runbooks</Link></Page>;
  if (!current) {
    return (
      <Page title="How it works" subtitle="Task-by-task guides. Read in order the first time.">
        <ol className="space-y-2">
          {runbooks.map((r, i) => (
            <li key={r.slug}>
              <Link to={`/help/${r.slug}`} className="surface p-4 flex items-start gap-3 hover:border-ink-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-me">
                <span className="display text-xl font-semibold text-ink-3 w-6 tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="font-medium block">{r.title}</span>
                  <span className="text-sm text-ink-2 block">{r.description}</span>
                  <span className="flex gap-1 mt-2">{r.audience.map((a) => <Badge key={a} tone={a === "laptop-owner" ? "me" : "neutral"}>{a}</Badge>)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="text-xs text-ink-3 mt-6">These pages are the files in <code>docs/runbooks</code>, rendered here. If the app changes, the runbook changes in the same commit.</p>
      </Page>
    );
  }
  const idx = runbooks.indexOf(current);
  const prev = runbooks[idx - 1], next = runbooks[idx + 1];
  return (
    <div className="px-4 py-5 md:px-8 md:py-8 mx-auto max-w-2xl">
      <Link to="/help" className="inline-flex items-center gap-1 text-sm text-ink-3 hover:text-ink mb-3"><ArrowLeft size={16} aria-hidden="true" /> How it works</Link>
      <h1 className="display text-2xl md:text-3xl font-semibold leading-tight">{current.title}</h1>
      <p className="text-sm text-ink-2 mt-1 mb-2">{current.description}</p>
      <div className="flex gap-1 mb-5">{current.audience.map((a) => <Badge key={a} tone={a === "laptop-owner" ? "me" : "neutral"}>who acts: {a}</Badge>)}</div>
      <article className="surface p-5 md:p-6 prose-report text-sm"><ReactMarkdown remarkPlugins={[remarkGfm]}>{current.body}</ReactMarkdown></article>
      <nav className="flex justify-between mt-6 text-sm" aria-label="Runbook navigation">
        {prev ? <Link to={`/help/${prev.slug}`} className="text-me flex items-center gap-1"><ArrowLeft size={14} aria-hidden="true" /> {prev.title}</Link> : <span />}
        {next ? <Link to={`/help/${next.slug}`} className="text-me flex items-center gap-1">{next.title} <ArrowRight size={14} aria-hidden="true" /></Link> : <span />}
      </nav>
    </div>
  );
}
