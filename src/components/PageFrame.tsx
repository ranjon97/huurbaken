import type { ReactNode } from "react";
import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import type { PageKey } from "@/lib/routes";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function PageFrame({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  const t = getDict(locale);
  return (
    <>
      <a className="skip-link" href="#content">
        {t.a11y.skip}
      </a>
      <Header locale={locale} page={page} />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
