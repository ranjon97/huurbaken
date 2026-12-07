import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { PageFrame } from "../PageFrame";
import { CtaBand, PageHero } from "../sections";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.aboutPage;
  return (
    <PageFrame locale={locale} page="about">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section">
        <div className="container split">
          <div className="split__lead">
            <h2>{p.nameTitle}</h2>
          </div>
          <div className="prose">
            {p.nameText.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container split">
          <div className="split__lead">
            <h2>{p.whoTitle}</h2>
          </div>
          <div className="prose">
            {p.whoText.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{p.principlesTitle}</h2>
          </div>
          <ul className="principles">
            {p.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={t.cta.title} text={t.cta.text} href={`${pathFor(locale, "home")}#offer`} button={t.cta.button} />
    </PageFrame>
  );
}
