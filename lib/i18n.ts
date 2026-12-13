export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type PageKey = "home" | "work" | "about" | "contact";

/**
 * Public URLs. English lives at the root (/work), Portuguese under /pt with
 * translated slugs (/pt/projetos). next.config.ts rewrites these onto the
 * internal /[lang]/<english-segment> routes.
 */
const routes: Record<PageKey, Record<Locale, string>> = {
  home: { en: "/", pt: "/pt" },
  work: { en: "/work", pt: "/pt/projetos" },
  about: { en: "/about", pt: "/pt/sobre" },
  contact: { en: "/contact", pt: "/pt/contacto" },
};

export function href(lang: Locale, page: PageKey): string {
  return routes[page][lang];
}

export function projectHref(lang: Locale, slug: string): string {
  return `${routes.work[lang]}/${slug}`;
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Absolute URL + hreflang alternates for a page, used in generateMetadata. */
export function alternatesFor(lang: Locale, path: Record<Locale, string>) {
  return {
    canonical: `${siteUrl}${path[lang] === "/" ? "" : path[lang]}` || siteUrl,
    languages: {
      en: `${siteUrl}${path.en === "/" ? "" : path.en}` || siteUrl,
      "pt-BR": `${siteUrl}${path.pt}`,
      "x-default": `${siteUrl}${path.en === "/" ? "" : path.en}` || siteUrl,
    },
  };
}

export function pagePaths(page: PageKey): Record<Locale, string> {
  return routes[page];
}

export function projectPaths(slug: string): Record<Locale, string> {
  return { en: projectHref("en", slug), pt: projectHref("pt", slug) };
}
