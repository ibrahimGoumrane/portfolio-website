"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { caseStudies, domains, flagship, search, ui, type Domain } from "@/lib/content";
import { articlePath, casePath } from "@/lib/routes";
import { articles } from "@/lib/articles";
import { DomainTag, Section, SectionHeading, StackList, StatusBadge } from "./primitives";

export function Work() {
  const { tr } = useLanguage();

  return (
    <Section id="work">
      <SectionHeading
        index={tr(ui.eyebrows.work)}
        title={tr(ui.sections.work)}
        lede={tr(ui.sections.workLede)}
      />
      <Featured />
      <CaseGrid />
    </Section>
  );
}

/** "Read the full case study" with an arrow, as a text link in the accent colour. */
export function CaseLink({ slug, title }: { slug: string; title: string }) {
  const { language, tr } = useLanguage();
  return (
    <Link
      href={casePath(language, slug)}
      className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal-ink underline-offset-4 hover:underline"
    >
      {tr(ui.readCaseStudy)}
      <span className="sr-only">: {title}</span>
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Featured: the OCP graduation project                                */
/* ------------------------------------------------------------------ */

function Featured() {
  const { tr } = useLanguage();

  return (
    <article className="flex flex-wrap gap-8 rounded-[18px] border border-rule bg-paper p-6 transition-colors duration-200 hover:border-signal sm:p-8">
      <div className="flex min-w-0 flex-[1_1_28rem] flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-xs font-medium text-white">
            {tr(ui.featured)}
          </span>
          <DomainTag domain="agents" />
          <StatusBadge status="live" />
        </div>
        <p className="font-mono text-[0.8125rem] text-ink-soft">
          {flagship.client} · {tr(flagship.period)}
        </p>
        <h3 className="wide text-[1.75rem] leading-tight text-balance">{tr(flagship.title)}</h3>
        <p className="text-base leading-relaxed text-ink-soft sm:text-[1.0625rem]">
          {tr(flagship.hook)} {tr(flagship.clientNote)}
        </p>
        <h4 className="sr-only">{tr(ui.stackLabel)}</h4>
        <StackList items={flagship.stack} />
        <div>
          <CaseLink slug={flagship.id} title={tr(flagship.title)} />
        </div>
      </div>

      {/* The pipeline is a real sequence, so it is numbered */}
      <div className="min-w-0 flex-[1_1_20rem]">
        <h4 className="mb-3 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.architecture)}</h4>
        <ol className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
          {flagship.pipeline.map((node) => (
            <li key={node.step} className="rounded-[10px] border border-rule bg-canvas px-3 py-2.5">
              <span className="tnum mr-1.5 font-mono text-xs text-signal-ink">{node.step}</span>
              <span className="text-[0.95rem] font-medium">{tr(node.label)}</span>
              <span className="sr-only">: {tr(node.detail)}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Client case studies: filter chips over a grid of cards              */
/* ------------------------------------------------------------------ */

function CaseGrid() {
  const { language, tr } = useLanguage();
  const [kind, setKind] = useState<Domain | "all">("all");

  const counts = (Object.keys(domains) as Domain[])
    .map((domain) => ({ domain, count: caseStudies.filter((c) => c.domain === domain).length }))
    .filter((c) => c.count > 0);
  const shown = caseStudies.filter((c) => kind === "all" || c.domain === kind);

  return (
    <div className="mt-8">
      <div role="group" aria-label={tr(search.filterLabel)} className="flex flex-wrap gap-2">
        {[{ domain: "all" as const, count: caseStudies.length }, ...counts].map(({ domain, count }) => {
          const active = kind === domain;
          return (
            <button
              key={domain}
              type="button"
              aria-pressed={active}
              onClick={() => setKind(domain)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border px-4 text-[0.95rem] font-medium transition-colors duration-200 [touch-action:manipulation]",
                active ? "border-ink bg-ink text-white" : "border-rule bg-canvas text-ink hover:border-ink"
              )}
            >
              {domain === "all" ? tr(search.all) : tr(domains[domain])}{" "}
              <span className="font-mono text-xs opacity-85">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-4">
        {shown.map((study) => (
          <li
            key={study.id}
            className="flex flex-col gap-3 rounded-2xl border border-rule bg-paper p-5 transition-colors duration-200 hover:border-signal sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <DomainTag domain={study.domain} />
              <StatusBadge status={study.status} />
            </div>
            <p className="text-[0.8125rem] text-ink-soft">
              {tr(study.client)} · {tr(study.period)}
            </p>
            <h3 className="semi-wide text-xl leading-snug font-bold text-balance">{tr(study.title)}</h3>
            <p className="text-[0.95rem] leading-relaxed text-ink-soft">{tr(study.hook)}</p>
            <h4 className="sr-only">{tr(ui.stackLabel)}</h4>
            <StackList items={study.stack.slice(0, 4)} />
            <div className="mt-auto flex flex-wrap gap-x-5 pt-1">
              <CaseLink slug={study.id} title={tr(study.title)} />
              {articles
                .filter((a) => a.caseSlug === study.id)
                .map((a) => (
                  <Link
                    key={a.slug}
                    href={articlePath(language, a.slug)}
                    className="inline-flex min-h-11 items-center font-semibold text-ink underline-offset-4 hover:underline"
                  >
                    {tr(ui.readArticle)}
                  </Link>
                ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
