import Link from "next/link";
import type { ReactNode } from "react";
import type { Faq, Step } from "@/content/types";

export function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

/** A real sequence, so numbering is meaningful. The numeral is decorative: the <ol> already announces order. */
export function Steps({ steps, headingLevel = 3 }: { steps: Step[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="steps">
      {steps.map((step, i) => (
        <li key={step.title} className="steps__item">
          <span className="steps__marker" aria-hidden="true">{i + 1}</span>
          <Heading>{step.title}</Heading>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title, text, href, button, children }: { title: string; text?: string; href: string; button: string; children?: ReactNode }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-band__card">
          <div className="cta-band__text">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          <Link href={href} className="btn btn--ink btn--large">
            {button}
          </Link>
          {children}
        </div>
      </div>
    </section>
  );
}
