import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { WorkGrid } from "@/components/WorkGrid";
import { getHomeCopy, getProjects, t } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  const [{ settings, heroTitle, heroSubtitle, aboutText }, projects] = await Promise.all([getHomeCopy(lang), getProjects()]);

  return (
    <>
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title">
              {heroTitle}
            </h1>
            <p className="hero-subtitle">{heroSubtitle}</p>
            <a href="#work" className="cta">
              {dict.hero.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-footer">
            <p className="slogan">{dict.hero.slogan}</p>
            <p className="hero-talk">
              {dict.hero.talk}, <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          </div>
        </section>

        <section id="work" className="section container" aria-label={dict.work.title}>
          <WorkGrid
            lang={lang}
            heading="h2"
            title={dict.work.title}
            labels={dict.work}
            projects={projects.map((p) => ({ ...p, tags: t(p.tags, lang) }))}
          />
        </section>

        <Marquee items={dict.marquee} />

        <section className="section container" aria-labelledby="expertise-title">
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

        <section className="section container" aria-labelledby="about-title">
          <div className="section-head">
            <h2 id="about-title" className="section-title">
              {dict.about.title}
            </h2>
          </div>
          <p className="about-text">{aboutText}</p>
          <div className="capabilities">
            <p className="label">{dict.about.capabilitiesTitle}</p>
            <ul className="capabilities-grid">
              {dict.about.capabilities.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <div className="container">
        <Footer dict={dict} settings={settings} />
      </div>
    </>
  );
}
