import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/familjen-grotesk/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "../globals.css";
import { getDict } from "@/content";
import { isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#0A2F35", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: `${t.meta.siteName}: ${t.meta.tagline}`, template: `%s | ${t.meta.siteName}` },
    applicationName: t.meta.siteName,
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "48x48" },
      ],
      apple: "/apple-touch-icon.png",
    },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale}>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads; that is not our bug. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
