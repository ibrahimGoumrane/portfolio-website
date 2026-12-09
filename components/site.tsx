"use client";

import type { ReactNode } from "react";
import { LanguageProvider, useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/content";
import type { Language } from "@/lib/routes";
import { Header } from "./header";
import { Footer } from "./footer";

/** Chrome shared by every page: skip link, header, footer and the language. */
export function Site({ lang, children }: { lang: Language; children: ReactNode }) {
  return (
    <LanguageProvider language={lang}>
      <Shell>{children}</Shell>
    </LanguageProvider>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { tr } = useLanguage();

  return (
    <>
      {/* Hidden above the viewport; slides into the header bar on keyboard focus. */}
      <a
        href="#main"
        className="fixed top-3 left-1/2 z-100 inline-flex h-10 -translate-x-1/2 -translate-y-[calc(100%+1rem)] items-center rounded-lg bg-teal px-4 text-sm font-semibold whitespace-nowrap text-white shadow-md transition-transform duration-200 focus-visible:translate-y-0"
      >
        {tr(ui.skipToContent)}
      </a>

      <Header />

      <main id="main" tabIndex={-1} className="min-h-dvh outline-none">
        {children}
      </main>

      <Footer />
    </>
  );
}
