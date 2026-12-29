"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { BOOKING_URL, hero, metrics, productionPanel, systemMap } from "@/lib/content";
import { domainStyle } from "./primitives";

/* ------------------------------------------------------------------ */
/* Hero: the headline on the left, three systems in production on the */
/* right, over a faint grid.                                           */
/* ------------------------------------------------------------------ */

export function Hero() {
  const { tr } = useLanguage();
  const callHref = BOOKING_URL || "#contact";
  const last = productionPanel.rows.length - 1;

  return (
    <section id="top" aria-labelledby="hero-title" className="graph-paper relative border-b border-rule">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-12 px-4 pt-28 pb-10 sm:px-8 md:pt-36 md:pb-12 lg:px-10">
        <div className="flex min-w-0 flex-[1_1_32rem] flex-col gap-6">
          <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-rule bg-canvas px-3.5 py-1.5 font-mono text-xs sm:text-[0.8125rem]">
            <span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-product" />
            {tr(hero.status)}
          </p>

          <h1
            id="hero-title"
            className="wide text-[2.5rem] leading-[1.04] text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            {tr(hero.headlineLead)} <span className="text-signal-ink">{tr(hero.headlineAccent)}</span>
          </h1>

          <p className="max-w-[62ch] text-base leading-relaxed text-ink-soft sm:text-lg">{tr(hero.lede)}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-signal px-5 font-semibold text-white transition-colors duration-200 hover:bg-ink"
            >
              {tr(hero.primaryCta)}
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </a>
            <a
              href={callHref}
              {...(BOOKING_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-12 items-center rounded-xl border-[1.5px] border-ink bg-canvas px-5 font-semibold text-ink transition-colors duration-200 hover:bg-paper"
            >
              {tr(hero.callCta)}
            </a>
          </div>

          <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-4">
            {metrics.map((metric) => (
              <div key={metric.value}>
                <dt className="semi-wide tnum text-[1.75rem] leading-tight font-bold">{metric.value}</dt>
                <dd className="text-sm text-ink-soft">{tr(metric.label)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="brackets relative mx-auto aspect-[4/5] w-full max-w-[22rem] min-w-0 flex-[0_1_22rem] overflow-hidden rounded-[22px] border border-rule bg-paper lg:mx-0">
          <Image
            src="/main.jpeg"
            alt={tr(hero.portraitAlt)}
            fill
            priority
            sizes="(max-width: 640px) 90vw, 352px"
            className="object-cover object-[50%_30%]"
          />
        </figure>
      </div>

      {/* Three systems in production, as one strip under the headline */}
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-8 md:pb-24 lg:px-10">
        <section
          aria-label={tr(productionPanel.label)}
          className="rounded-[18px] border border-rule bg-paper p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-rule pb-3 font-mono text-[0.8125rem] text-ink-soft">
            <span>{productionPanel.title}</span>
            <span className="inline-flex items-center gap-1.5 text-product">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-product" />
              {tr(productionPanel.count)}
            </span>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-x-8">
            {productionPanel.rows.map((row, i) => (
              <li key={i} className={cn("pt-4", i < last && "border-b border-rule pb-4 sm:border-b-0")}>
                <p className={cn("font-mono text-xs uppercase", domainStyle[row.domain].ink)}>{tr(row.tag)}</p>
                <p className="semi-wide mt-0.5 text-[1.625rem] leading-tight font-bold">{tr(row.value)}</p>
                <p className="mt-0.5 text-sm text-ink-soft">{tr(row.detail)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How I build: documents → find → reason → answer, all on the cloud   */
/* ------------------------------------------------------------------ */

export function SystemMap() {
  const { tr } = useLanguage();
  const base = domainStyle[systemMap.base.domain];
  const ends = [systemMap.input, systemMap.output];

  const EndCard = ({ index, end }: { index: number; end: (typeof ends)[number] }) => (
    <li className="flex flex-col gap-2 rounded-2xl border border-rule bg-canvas p-5">
      <p className="font-mono text-[0.8125rem] text-ink-soft">{String(index).padStart(2, "0")}</p>
      <h3 className="semi-wide text-xl font-bold">{tr(end.label)}</h3>
      <p className="text-[0.95rem] text-ink-soft">{tr(end.detail)}</p>
    </li>
  );

  return (
    <div>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
        <EndCard index={1} end={systemMap.input} />
        {systemMap.stages.map((stage, i) => {
          const s = domainStyle[stage.domain];
          return (
            <li key={i} className="flex flex-col gap-2 rounded-2xl border border-rule bg-canvas p-5">
              <p className={cn("font-mono text-[0.8125rem]", s.ink)}>{String(i + 2).padStart(2, "0")}</p>
              <h3 className="semi-wide text-xl font-bold">{tr(stage.label)}</h3>
              <ol className="space-y-1">
                {stage.steps.map((item, j) => (
                  <li key={j} className="text-[0.95rem] text-ink-soft">
                    {tr(item)}
                  </li>
                ))}
              </ol>
              <p className="mt-auto border-t border-rule pt-2.5 text-sm font-medium">{tr(stage.proof)}</p>
            </li>
          );
        })}
        <EndCard index={systemMap.stages.length + 2} end={systemMap.output} />
      </ol>

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-dashed border-rule bg-canvas px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center">
        <p className={cn("font-mono text-[0.8125rem] uppercase", base.ink)}>{tr(systemMap.base.label)}</p>
        <ul className="flex flex-wrap gap-1.5">
          {systemMap.base.items.map((item) => (
            <li key={item} className="rounded-md bg-stone-tint px-2 py-1 font-mono text-xs text-ink">
              {item}
            </li>
          ))}
        </ul>
        <p className="text-sm text-ink-soft sm:ml-auto">{tr(systemMap.base.proof)}</p>
      </div>
    </div>
  );
}
