"use client";

import type React from "react";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { domains, hero, identity, metrics, search, systemMap, type Domain } from "@/lib/content";
import { caseSlugs, casePath } from "@/lib/routes";
import { getCase, type CaseView } from "@/lib/cases";
import { domainStyle } from "./primitives";

/** Animation order for the system map; see `.map-node` in globals.css. */
const step = (n: number) => ({ "--step": n }) as React.CSSProperties;

/* ------------------------------------------------------------------ */
/* Search: a real keyword match over the case studies                  */
/* ------------------------------------------------------------------ */

const allCases: CaseView[] = caseSlugs.map((slug) => getCase(slug)!);

/** Lower-case, accents stripped, anything but letters and digits as spaces. */
const normalize = (text: string) =>
  ` ${text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")} `;

const tokenize = (query: string) =>
  normalize(query)
    .split(" ")
    .filter((t) => t.length >= 2);

/**
 * Share of query words found at the start of a word in the case study.
 * A hit in the title, hook, client, stack or kind counts fully; a hit only
 * in the longer problem/approach/outcome text counts half.
 */
function score(view: CaseView, tokens: string[], lang: "en" | "fr") {
  const t = (v: string | { en: string; fr: string }) => (typeof v === "string" ? v : v[lang]);
  const head = normalize(
    [t(view.title), t(view.hook), t(view.client), view.stack.join(" "), t(domains[view.domain])].join(" ")
  );
  const body = normalize([t(view.problem), t(view.approach), t(view.outcome)].join(" "));
  const hits = tokens.reduce((sum, token) => {
    if (head.includes(` ${token}`)) return sum + 1;
    if (body.includes(` ${token}`)) return sum + 0.5;
    return sum;
  }, 0);
  return hits / tokens.length;
}

/** The hook with every word that starts with a query word marked. */
function Highlighted({ text, tokens }: { text: string; tokens: string[] }) {
  return (
    <>
      {text.split(/(\s+)/).map((word, i) => {
        const bare = normalize(word).trim();
        const hit = bare && tokens.some((token) => bare.split(" ").some((w) => w.startsWith(token)));
        return hit ? <mark key={i}>{word}</mark> : <span key={i}>{word}</span>;
      })}
    </>
  );
}

export function Hero() {
  const { language, tr } = useLanguage();
  const [query, setQuery] = useState(() => search.defaultQuery[language]);
  const [kind, setKind] = useState<Domain | "all">("all");

  const tokens = useMemo(() => tokenize(query), [query]);
  const inKind = allCases.filter((c) => kind === "all" || c.domain === kind);
  const ranked = tokens.length
    ? inKind
        .map((view, order) => ({ view, order, score: score(view, tokens, language) }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score || a.order - b.order)
    : inKind.map((view, order) => ({ view, order, score: null as number | null }));
  const shown = ranked.slice(0, 4);

  const counts = (Object.keys(domains) as Domain[]).map((d) => ({
    domain: d,
    count: allCases.filter((c) => c.domain === d).length,
  })).filter((c) => c.count > 0);

  const summary = !tokens.length
    ? tr(search.browse).replace("{n}", String(ranked.length))
    : ranked.length === 1
      ? tr(search.result)
      : tr(search.results).replace("{n}", String(ranked.length));

  return (
    <section id="top" className="graph-paper relative border-b border-rule">
      <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-16 sm:px-8 md:pt-32 md:pb-20 lg:px-10">
        <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-soft sm:text-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
          {tr(hero.status)} · {tr(identity.location)}
        </p>

        <h1 className="wide mt-5 max-w-[17ch] text-[2.9rem] leading-[0.95] text-balance sm:text-7xl lg:text-[6rem]">
          {tr(hero.headlineLead)} <em className="text-signal-ink">{tr(hero.headlineAccent)}</em>
        </h1>

        <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-soft sm:text-lg">{tr(hero.lede)}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            {/* The search box */}
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-3 rounded-2xl border-[1.5px] border-ink bg-paper px-4 py-3.5 shadow-[6px_6px_0_var(--ink)] focus-within:shadow-[6px_6px_0_var(--signal)] sm:px-5 sm:py-4"
            >
              <Search className="size-5 shrink-0" aria-hidden="true" />
              <label htmlFor="work-search" className="hidden shrink-0 font-mono text-base text-ink-soft sm:block">
                {tr(search.prompt)}
              </label>
              <input
                id="work-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={tr(search.label)}
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-mono text-base font-bold caret-signal outline-none placeholder:font-normal placeholder:text-ink-soft sm:text-lg [&::-webkit-search-cancel-button]:cursor-pointer"
                placeholder={tr(search.defaultQuery)}
              />
            </form>

            {/* Kind filters and the result count */}
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <div role="group" aria-label={tr(search.filterLabel)} className="flex flex-wrap gap-2">
                {[{ domain: "all" as const, count: allCases.length }, ...counts].map(({ domain, count }) => {
                  const active = kind === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setKind(domain)}
                      className={cn(
                        "min-h-9 cursor-pointer rounded-full px-3 transition-colors duration-200",
                        active ? "bg-ink text-white" : "border border-rule bg-paper hover:border-ink"
                      )}
                    >
                      {domain === "all" ? tr(search.all) : tr(domains[domain]).toLowerCase()} · {count}
                    </button>
                  );
                })}
              </div>
              <p aria-live="polite" className="py-2 text-ink-soft sm:ml-auto">
                {summary}
              </p>
            </div>

            {/* Results */}
            {shown.length > 0 ? (
              <ol className="mt-5 border-t-[1.5px] border-ink">
                {shown.map(({ view, score: s }, i) => (
                  <li
                    key={view.slug}
                    className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-3 border-b border-rule py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)_7rem] sm:gap-x-5"
                  >
                    <span className="tnum pt-0.5 font-mono text-xs text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-mono text-xs text-ink-soft">
                        {tr(view.client)} · {tr(view.period)} · {tr(domains[view.domain]).toLowerCase()}
                      </p>
                      <h3 className="mt-1.5 text-xl leading-snug font-semibold text-balance sm:text-2xl">
                        <Link
                          href={casePath(language, view.slug)}
                          className="decoration-signal decoration-2 underline-offset-4 hover:underline"
                        >
                          {tr(view.title)}
                        </Link>
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                        <Highlighted text={tr(view.hook)} tokens={tokens} />
                      </p>
                    </div>
                    {s !== null && (
                      <div className="col-start-2 flex items-center gap-3 sm:col-start-3 sm:block sm:text-right">
                        <p className="tnum font-mono text-lg font-bold sm:text-xl">
                          {s.toFixed(2)}
                          <span className="sr-only"> {tr(search.scoreLabel)}</span>
                        </p>
                        <div aria-hidden="true" className="h-1.5 w-24 rounded-full bg-stone-tint sm:mt-2 sm:w-full">
                          <div className="h-1.5 rounded-full bg-signal" style={{ width: `${Math.round(s * 100)}%` }} />
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-5 border-t-[1.5px] border-ink py-8">
                <p className="text-base">{tr(search.noResults).replace("{q}", query.trim())}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {search.suggestions.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => {
                        setKind("all");
                        setQuery(word);
                      }}
                      className="min-h-9 cursor-pointer rounded-full border border-rule bg-paper px-3 font-mono text-xs hover:border-ink"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <a
              href="#work"
              className="mt-5 inline-flex min-h-11 items-center font-mono text-sm font-bold decoration-signal decoration-2 underline-offset-4 hover:underline"
            >
              {tr(search.seeAll).replace("{n}", String(allCases.length))} ↓
            </a>
          </div>

          {/* About this index */}
          <aside className="flex flex-col gap-4">
            <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl border-[1.5px] border-ink bg-paper lg:max-w-none">
              <Image
                src="/main.jpeg"
                alt={tr(hero.portraitAlt)}
                fill
                priority
                sizes="(max-width: 1024px) 320px, 320px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-5 rounded-2xl bg-ink p-6 text-white">
              <p className="font-mono text-xs text-white/60">{search.statsTitle}</p>
              <dl className="flex flex-col gap-5">
                {metrics.map((metric) => (
                  <div key={metric.value}>
                    <dt className="tnum text-5xl leading-none font-semibold tracking-tight">{metric.value}</dt>
                    <dd className="mt-1.5 text-sm text-white/75">{tr(metric.label)}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-signal px-4 font-semibold text-ink transition-colors duration-200 hover:bg-white"
              >
                {tr(search.startProject)} →
              </a>
              <a
                href={`mailto:${identity.email}`}
                className="text-center font-mono text-xs break-all text-white/75 underline-offset-4 hover:text-white hover:underline"
              >
                {identity.email}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* System map: documents → find → reason → answer, all on the cloud    */
/* ------------------------------------------------------------------ */

export function SystemMap() {
  const { tr } = useLanguage();
  const base = domainStyle[systemMap.base.domain];

  return (
    <figure>
      <figcaption className="semi-wide mb-5 text-lg font-bold">{tr(systemMap.title)}</figcaption>

      <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_2.75rem_1.3fr_2.75rem_1.3fr_2.75rem_1fr] lg:gap-0">
        <EndNode style={step(0)} label={tr(systemMap.input.label)} detail={tr(systemMap.input.detail)} />
        <Wire style={step(0)} />

        {systemMap.stages.map((stage, i) => {
          const s = domainStyle[stage.domain];
          return (
            <div key={i} className="contents">
              <article
                style={step(i + 1)}
                className={cn("map-node flex flex-col overflow-hidden rounded-xl border-2 bg-paper", s.border)}
              >
                <h3 className={cn("wide px-4 py-2.5 text-lg font-extrabold", s.fill, s.onFill)}>
                  {tr(stage.label)}
                </h3>
                <ol className="flex-1 space-y-2 px-4 py-4">
                  {stage.steps.map((item, j) => (
                    <li key={j} className="flex items-baseline gap-2.5 text-sm">
                      <span className={cn("tnum text-xs font-bold", s.ink)}>{j + 1}</span>
                      {tr(item)}
                    </li>
                  ))}
                </ol>
                <p className={cn("flex items-start gap-2 px-4 py-3 text-sm font-medium", s.tint, s.ink)}>
                  <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {tr(stage.proof)}
                </p>
              </article>
              <Wire style={step(i + 1)} />
            </div>
          );
        })}

        <EndNode style={step(3)} label={tr(systemMap.output.label)} detail={tr(systemMap.output.detail)} />
      </div>

      <div
        style={step(4)}
        className={cn(
          "map-node mt-3 flex flex-col gap-3 rounded-xl border-2 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center",
          base.border,
          base.tint
        )}
      >
        <p className={cn("text-sm font-bold", base.ink)}>{tr(systemMap.base.label)}</p>
        <ul className="flex flex-wrap gap-1.5">
          {systemMap.base.items.map((item) => (
            <li key={item} className="rounded-md bg-paper px-2 py-1 text-xs font-medium text-ink">
              {item}
            </li>
          ))}
        </ul>
        <p className={cn("flex items-center gap-2 text-sm font-medium sm:ml-auto", base.ink)}>
          <Check className="size-4 shrink-0" aria-hidden="true" />
          {tr(systemMap.base.proof)}
        </p>
      </div>
    </figure>
  );
}

function EndNode({
  label,
  detail,
  style,
}: {
  label: string;
  detail: string;
  style: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className="map-node flex flex-col justify-center rounded-xl border border-rule bg-stone-tint px-4 py-4"
    >
      <p className="semi-wide text-base font-bold">{label}</p>
      <p className="mt-1.5 text-sm leading-snug text-stone-ink">{detail}</p>
    </div>
  );
}

/** Connector: points down on narrow screens, right on wide ones. */
function Wire({ style }: { style: React.CSSProperties }) {
  return (
    <div aria-hidden="true" className="grid h-8 place-items-center lg:h-auto">
      <svg
        viewBox="0 0 40 12"
        style={style}
        className="map-wire h-3 w-10 rotate-90 text-ink lg:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M3 6H35" />
        <path pathLength={1} d="M30 1.5L35.5 6L30 10.5" />
      </svg>
    </div>
  );
}
