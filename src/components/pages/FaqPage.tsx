import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { PageFrame } from "../PageFrame";
import { CtaBand, FaqList, PageHero } from "../sections";

export function FaqPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.faqPage;
  return (
    <PageFrame locale={locale} page="faq">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section">
        <div className="container container--narrow">
          <FaqList items={p.items} />
        </div>
      </section>
      <CtaBand title={p.ctaTitle} href={pathFor(locale, "contact")} button={t.nav.contact} />
    </PageFrame>
  );
}
