import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { getHomeCopy } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { alternatesFor, pagePaths, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  return {
    title: dict.nav.about,
    description: dict.seo.aboutDescription,
    alternates: alternatesFor(lang, pagePaths("about")),
    openGraph: { title: `${dict.nav.about} — IGGOW`, description: dict.seo.aboutDescription },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  const { settings, aboutText } = await getHomeCopy(lang);
  const a = dict.about;

  return (
    <>
      <main id="main">
        <section className="container page-top">
          <h1 className="section-title">{a.title}</h1>
          <p className="about-text" style={{ marginTop: "clamp(32px, 3.333vw, 48px)" }}>
            {aboutText}
          </p>
        </section>

        <section className="container section" aria-labelledby="cap-title">
          <h2 id="cap-title" className="label">
            {a.capabilitiesTitle}
          </h2>
          <ul className="capabilities-grid">
            {a.capabilities.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <Marquee items={dict.marquee} />

        <section className="container section" aria-labelledby="expertise-title">
          <div className="section-head">
            <h2 id="expertise-title" className="section-title">
              {dict.expertise.title}
            </h2>
          </div>
          <div className="expertise-grid">
            {dict.expertise.items.map((item) => (
              <article key={item.title} className="expertise-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container section" aria-labelledby="audience-title">
          <h2 id="audience-title" className="label" style={{ marginBottom: 24 }}>
            {a.audienceTitle}
          </h2>
          <ul className="cols-3">
            {a.audience.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container section" aria-labelledby="values-title">
          <p className="statement">{a.statement}</p>
          <h2 id="values-title" className="label" style={{ margin: "48px 0 16px" }}>
            {a.valuesTitle}
          </h2>
          <ul className="values">
            {a.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </section>
      </main>
      <div className="container">
        <Footer dict={dict} settings={settings} />
      </div>
    </>
  );
}
