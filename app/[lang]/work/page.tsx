import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { WorkGrid } from "@/components/WorkGrid";
import { getProjects, getSettings, t } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { alternatesFor, pagePaths, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  return {
    title: dict.work.pageTitle,
    description: dict.seo.workDescription,
    alternates: alternatesFor(lang, pagePaths("work")),
    openGraph: { title: `${dict.work.pageTitle} — IGGOW`, description: dict.seo.workDescription },
  };
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  const [projects, settings] = await Promise.all([getProjects(), getSettings()]);

  return (
    <>
      <main id="main" className="container page-top">
        <WorkGrid
          lang={lang}
          heading="h1"
          title={dict.work.title}
          intro={dict.work.pageIntro}
          labels={dict.work}
          projects={projects.map((p) => ({ ...p, tags: t(p.tags, lang) }))}
        />
      </main>
      <div className="container">
        <Footer dict={dict} settings={settings} />
      </div>
    </>
  );
}
