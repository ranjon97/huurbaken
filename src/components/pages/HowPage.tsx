import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { PageFrame } from "../PageFrame";
import { CtaBand, PageHero, Steps } from "../sections";

export function HowPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.howPage;
  return (
    <PageFrame locale={locale} page="howItWorks">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section">
        <div className="container">
          <Steps steps={p.steps} headingLevel={2} />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split">
          <div className="split__lead">
            <h2>{p.needTitle}</h2>
            <p>{p.needIntro}</p>
          </div>
          <ul className="checklist">
            {p.needItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="split__lead">
            <h2>{p.tenantTitle}</h2>
          </div>
          <div className="prose">
            {p.tenantText.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={p.ctaTitle} href={`${pathFor(locale, "home")}#offer`} button={t.cta.button} />
    </PageFrame>
  );
}
