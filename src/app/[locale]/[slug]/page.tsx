import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/pages/AboutPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { FaqPage } from "@/components/pages/FaqPage";
import { HowPage } from "@/components/pages/HowPage";
import { ImprintPage, PrivacyPage } from "@/components/pages/LegalPage";
import { isLocale, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { pageForSlug, staticSlugParams, type PageKey } from "@/lib/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticSlugParams();
}

type Params = Promise<{ locale: string; slug: string }>;

const pages: Record<Exclude<PageKey, "home">, (props: { locale: Locale }) => React.ReactNode> = {
  howItWorks: HowPage,
  about: AboutPage,
  faq: FaqPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  imprint: ImprintPage,
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const key = pageForSlug(locale, slug);
  return key ? buildMetadata(locale, key) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const key = pageForSlug(locale, slug);
  if (!key || key === "home") notFound();
  const Component = pages[key];
  return <Component locale={locale} />;
}
