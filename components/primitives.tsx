"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { domains, ui, type Domain, type L, type Status } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Domain styles — each kind of work has its own colour, always shown */
/* next to its name. Full class strings so Tailwind can see them.      */
/* ------------------------------------------------------------------ */

type DomainClasses = {
  fill: string;
  ink: string;
  tint: string;
  border: string;
  edge: string;
  onFill: string;
};

export const domainStyle: Record<Domain, DomainClasses> = {
  retrieval: {
    fill: "bg-rag",
    ink: "text-rag",
    tint: "bg-rag-tint",
    border: "border-rag",
    edge: "border-l-rag",
    onFill: "text-white",
  },
  agents: {
    fill: "bg-agents",
    ink: "text-agents",
    tint: "bg-agents-tint",
    border: "border-agents",
    edge: "border-l-agents",
    onFill: "text-white",
  },
  cloud: {
    fill: "bg-cloud",
    ink: "text-cloud",
    tint: "bg-cloud-tint",
    border: "border-cloud",
    edge: "border-l-cloud",
    onFill: "text-white",
  },
  product: {
    fill: "bg-product",
    ink: "text-product",
    tint: "bg-product-tint",
    border: "border-product",
    edge: "border-l-product",
    onFill: "text-white",
  },
};

/** A small tag naming the kind of work, in that kind's colour. */
export function DomainTag({ domain }: { domain: Domain }) {
  const { tr } = useLanguage();
  const style = domainStyle[domain];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-medium",
        style.tint,
        style.ink
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", style.fill)} />
      {tr(domains[domain])}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Section shell                                                       */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  children,
  className,
  bleed,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Full-bleed background; the inner container still constrains width. */
  bleed?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-20", bleed)}>
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-4 py-16 sm:px-8 md:py-24 lg:px-10",
          className
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  lede,
  index,
}: {
  title: string;
  lede?: string;
  /** Section number and name shown above the title, e.g. "01 / Work". */
  index?: string;
}) {
  return (
    <header className="mb-10 max-w-2xl md:mb-12">
      {index && <p className="eyebrow mb-3 uppercase">{index}</p>}
      <h2 className="wide text-[2rem] leading-[1.08] text-balance sm:text-[2.75rem]">{title}</h2>
      {lede && (
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-soft sm:text-lg">{lede}</p>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Stack & status                                                      */
/* ------------------------------------------------------------------ */

export function StackList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md bg-stone-tint px-2 py-1 font-mono text-xs leading-none text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Status is conveyed by a dot, a colour AND a word, never colour alone. */
export function StatusBadge({ status }: { status: Status }) {
  const { tr } = useLanguage();
  const label = tr(ui.statusLabels[status] as L);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-medium",
        status === "live"
          ? "bg-product-tint text-product"
          : status === "building"
            ? "bg-cloud-tint text-cloud"
            : "bg-muted text-ink-soft"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          status === "live" ? "bg-product" : status === "building" ? "bg-cloud" : "bg-ink-soft"
        )}
      />
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[0.95rem] font-semibold " +
  "transition-[background-color,border-color,color,transform] duration-200 " +
  "cursor-pointer active:translate-y-px [touch-action:manipulation]";

export function PrimaryLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(buttonBase, "bg-signal text-white hover:bg-ink", className)}
    >
      {children}
    </a>
  );
}

export function GhostLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        buttonBase,
        "border-[1.5px] border-ink bg-canvas text-ink hover:bg-paper",
        className
      )}
    >
      {children}
    </a>
  );
}
