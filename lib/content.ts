import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { getDictionary } from "./dictionary";
import type { Locale } from "./i18n";
import { sanityClient } from "./sanity";

export type Localized<T = string> = { en?: T; pt?: T };
export type Category = "product" | "brand" | "digital";

export type Project = {
  slug: string;
  title: string;
  categories: Category[];
  cover?: string | null;
  coverAlt?: string | null;
  lqip?: string | null;
  tags: Localized;
  client: string;
  role: Localized;
  year: string;
  challenge: Localized;
  strategy: Localized;
  solution: Localized;
  results: { value: string; label: Localized }[];
};

export type Settings = {
  email: string;
  socials: { label: string; url: string }[];
  heroTitle?: Localized;
  heroSubtitle?: Localized;
  aboutText?: Localized;
};

export function t(value: Localized | undefined, lang: Locale, fallback = ""): string {
  return value?.[lang] || value?.en || fallback;
}

/* ------------------------------------------------------------------ */
/* Fallback content: used until the Sanity project is configured.      */
/* The four covers come from the Figma Home (Arcture, Ouro, VIA, ONE). */
/* Case copy and metrics are the Figma TEMPLATE, not real results.     */
/* ------------------------------------------------------------------ */

const templateCase = (name: string): Omit<Project, "slug" | "title" | "categories" | "tags"> => ({
  client: name,
  role: { en: "Product Strategy, UX/UI, Design System", pt: "Estratégia de Produto, UX/UI, Design System" },
  year: "2026",
  challenge: {
    en: `${name} needed to simplify a fragmented operational workflow into a single, scalable digital product—without sacrificing speed or precision.`,
    pt: `A ${name} precisava de simplificar um fluxo operacional fragmentado num único produto digital escalável — sem comprometer a velocidade nem a precisão.`,
  },
  strategy: {
    en: "We started at the business core before drawing a single screen. By stripping away unnecessary features and establishing a strict modular architecture, we turned complex data into clear, actionable decisions.",
    pt: "Começámos pelo desafio de negócio antes de desenhar qualquer ecrã. Ao eliminar funcionalidades desnecessárias e estabelecer uma arquitetura modular rigorosa, transformámos dados complexos em decisões claras e acionáveis.",
  },
  solution: {
    en: "A unified platform built on a custom design system and intuitive interface patterns—reducing user friction and accelerating daily execution across teams.",
    pt: "Uma plataforma unificada construída sobre um design system próprio e interfaces intuitivas — reduzindo a fricção dos utilizadores e acelerando a execução diária das equipas.",
  },
  results: [
    { value: "~45%", label: { en: "Operational friction in core daily workflows", pt: "Fricção operacional nos fluxos principais" } },
    { value: "2.5x", label: { en: "Faster onboarding for new enterprise users", pt: "Mais rapidez no onboarding de novos utilizadores" } },
    { value: "100%", label: { en: "Unified brand and product ecosystem", pt: "Ecossistema de marca e produto unificado" } },
  ],
});

const fallbackProjects: Project[] = [
  {
    slug: "arcture",
    title: "Arcture",
    categories: ["brand"],
    tags: { en: "Brand Identity • Design System", pt: "Identidade de Marca • Design System" },
    cover: "/work/arcture.jpg",
    ...templateCase("Arcture"),
  },
  {
    slug: "ouro",
    title: "Ouro",
    categories: ["product"],
    tags: { en: "Product Design • AI Integration", pt: "Product Design • Integração IA" },
    cover: "/work/ouro.jpg",
    ...templateCase("Ouro"),
  },
  {
    slug: "via",
    title: "VIA",
    categories: ["digital"],
    tags: { en: "Digital Experience • UX/UI", pt: "Experiência Digital • UX/UI" },
    cover: "/work/via.jpg",
    ...templateCase("VIA"),
  },
  {
    slug: "one",
    title: "ONE",
    categories: ["product", "brand"],
    tags: { en: "Product Design • Brand Identity • AI Integration", pt: "Product Design • Identidade de Marca • Integração IA" },
    cover: "/work/one.jpg",
    ...templateCase("ONE"),
  },
];

const fallbackSettings: Settings = {
  email: "hello@iggow.com",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/iggow" },
    { label: "Instagram", url: "https://www.instagram.com/iggowstudio" },
    { label: "X", url: "https://x.com/iggow" },
    { label: "YouTube", url: "https://www.youtube.com/@iggow" },
  ],
};

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

const projectFields = `
  "slug": slug.current, title, categories,
  "cover": cover.asset->url, "coverAlt": cover.alt, "lqip": cover.asset->metadata.lqip,
  tags, client, role, year, challenge, strategy, solution,
  "results": coalesce(results[]{value, label}, [])
`;

const revalidate = { next: { revalidate: 60, tags: ["sanity"] } };

async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(groq, params, revalidate);
  } catch (error) {
    console.error("[sanity] query failed, using fallback content", error);
    return null;
  }
}

export async function getProjects(): Promise<Project[]> {
  const data = await query<Project[]>(
    `*[_type == "project" && defined(slug.current)] | order(order asc, _createdAt asc){${projectFields}}`,
  );
  if (data && data.length > 0) return data;
  // Use the Figma cover exports when they are present in /public/work.
  return fallbackProjects.map((p) => ({
    ...p,
    cover: p.cover && existsSync(join(process.cwd(), "public", p.cover)) ? p.cover : null,
    coverAlt: p.title,
  }));
}

export async function getProject(slug: string): Promise<{ project: Project; next: Project } | null> {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function getSettings(): Promise<Settings> {
  const data = await query<Partial<Settings>>(
    `*[_type == "siteSettings"][0]{email, "socials": socials[]{label, url}, heroTitle, heroSubtitle, aboutText}`,
  );
  return {
    ...fallbackSettings,
    ...Object.fromEntries(Object.entries(data ?? {}).filter(([, v]) => v != null && !(Array.isArray(v) && v.length === 0))),
  } as Settings;
}

/** Copy that can be overridden in the CMS, merged over the dictionary. */
export async function getHomeCopy(lang: Locale) {
  const [settings, dict] = [await getSettings(), getDictionary(lang)];
  return {
    settings,
    heroTitle: t(settings.heroTitle, lang, dict.hero.title),
    heroSubtitle: t(settings.heroSubtitle, lang, dict.hero.subtitle),
    aboutText: t(settings.aboutText, lang, dict.about.text),
  };
}
