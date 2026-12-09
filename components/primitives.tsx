"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { domains, ui, type Domain, type L, type Status } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Domain styles — one signal accent for every kind of work; the tag's word   */
/* tells the kinds apart. Full class strings so Tailwind can see them. */
/* ------------------------------------------------------------------ */

const accent = {
  fill: "bg-signal",
  ink: "text-signal-ink",
  tint: "bg-signal-tint",
  border: "border-signal",
  edge: "border-l-signal",
  onFill: "text-ink",
};

export const domainStyle: Record<
  Domain,
  { fill: string; ink: string; tint: string; border: string; edge: string; onFill: string }
> = {
  retrieval: accent,
  agents: accent,
  cloud: accent,
  product: accent,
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

export function SectionHeading({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="mb-10 max-w-2xl md:mb-12">
      <h2 className="wide text-4xl leading-[1.02] text-balance sm:text-5xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-soft">{lede}</p>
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
          className="rounded-md border border-rule bg-paper px-2 py-1 text-xs leading-none text-ink-soft"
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
  const isActive = status === "live" || status === "building";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-medium",
        isActive ? "bg-signal-tint text-signal-ink" : "bg-muted text-ink-soft"
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", isActive ? "bg-signal" : "bg-ink-soft")}
      />
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold " +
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
      className={cn(buttonBase, "bg-ink text-white hover:bg-signal hover:text-ink", className)}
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
        "border border-rule bg-paper text-ink hover:border-ink",
        className
      )}
    >
      {children}
    </a>
  );
}
