import Link from "next/link";
import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { buyIcons } from "../icons";
import { LeadForm } from "../LeadForm";
import { PageFrame } from "../PageFrame";
import { CtaBand, FaqList, Steps } from "../sections";
import { Skyline } from "../Skyline";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <PageFrame locale={locale} page="home">
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="badge">{t.hero.badge}</p>
            <h1>
              {t.hero.title.split(/(?<=\.)\s+/).map((sentence) => (
                <span key={sentence} className="hero__sentence">{sentence}</span>
              ))}
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <ul className="hero__points">
              {t.hero.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div className="card hero__form" id="offer">
            <h2>{t.hero.formTitle}</h2>
            <p className="hero__form-intro">{t.hero.formIntro}</p>
            <LeadForm locale={locale} text={t.form} privacyHref={pathFor(locale, "privacy")} variant="compact" />
          </div>
        </div>
        <Skyline label={t.hero.skylineLabel} />
      </section>

      <section className="section section--dark" aria-labelledby="buys-title">
        <div className="container">
          <div className="section__head">
            <h2 id="buys-title">{t.buys.title}</h2>
            <p>{t.buys.intro}</p>
          </div>
          <ul className="buys">
            {t.buys.items.map((item, i) => {
              const Icon = buyIcons[i];
              return (
              <li key={item.title} className="buys__item">
                <span className="buys__icon"><Icon /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section__head">
            <h2 id="how-title">{t.how.title}</h2>
            <p>
              {t.how.intro}{" "}
              <Link href={pathFor(locale, "howItWorks")} className="text-link">
                {t.how.more}
              </Link>
            </p>
          </div>
          <Steps steps={t.how.steps} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="compare-title">
        <div className="container">
          <div className="section__head">
            <h2 id="compare-title">{t.compare.title}</h2>
            <p>{t.compare.intro}</p>
          </div>
          <div className="compare-wrap">
          <table className="compare">
            <caption className="sr-only">{t.compare.caption}</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">{t.compare.columns.label}</span></th>
                <th scope="col" className="compare__us">{t.compare.columns.us}</th>
                <th scope="col">{t.compare.columns.them}</th>
              </tr>
            </thead>
            <tbody>
              {t.compare.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className="compare__us">{row.us}</td>
                  <td>{row.them}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <dl className="compare-list">
            {t.compare.rows.map((row) => (
              <div key={row.label} className="compare-list__row">
                <dt>{row.label}</dt>
                <dd className="compare-list__us"><span>{t.compare.columns.us}</span>{row.us}</dd>
                <dd><span>{t.compare.columns.them}</span>{row.them}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container split">
          <div className="split__lead">
            <h2 id="faq-title">{t.faqSection.title}</h2>
            <Link href={pathFor(locale, "faq")} className="text-link">
              {t.faqSection.more}
            </Link>
          </div>
          <FaqList items={t.faqPage.items.slice(0, 5)} />
        </div>
      </section>

      <CtaBand title={t.cta.title} text={t.cta.text} href="#offer" button={t.cta.button} />
    </PageFrame>
  );
}
