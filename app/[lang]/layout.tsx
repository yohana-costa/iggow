import type { Metadata, Viewport } from "next";
import { Asta_Sans, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { getSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { alternatesFor, isLocale, locales, pagePaths, siteUrl } from "@/lib/i18n";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-var",
  display: "swap",
});

// "42dot Sans" in the Figma. The foundry renamed the family to Asta Sans.
const asta = Asta_Sans({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-asta-var",
  display: "swap",
  adjustFontFallback: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.seo.homeTitle, template: "%s — IGGOW" },
    description: dict.seo.homeDescription,
    applicationName: "IGGOW",
    alternates: alternatesFor(lang, pagePaths("home")),
    openGraph: {
      type: "website",
      siteName: "IGGOW",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      alternateLocale: lang === "pt" ? "en_US" : "pt_BR",
    },
    twitter: { card: "summary_large_image", site: "@iggow" },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const settings = await getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "IGGOW",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    email: settings.email,
    foundingDate: "2025",
    slogan: "Create What's Next. Shape Tomorrow.",
    description: dict.seo.homeDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Votuporanga",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: settings.socials.map((s) => s.url),
  };

  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${inter.variable} ${asta.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {lang === "pt" ? "Ir para o conteúdo" : "Skip to content"}
        </a>
        <Header lang={lang} nav={dict.nav} langSwitch={dict.langSwitch} />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
