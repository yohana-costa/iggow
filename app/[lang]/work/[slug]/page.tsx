import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { getProject, getProjects, getSettings, t } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { alternatesFor, href, locales, projectHref, projectPaths, type Locale } from "@/lib/i18n";

export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjects();
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const data = await getProject(slug);
  if (!data) return {};
  const { project } = data;
  const description = t(project.challenge, lang).slice(0, 160);
  return {
    title: project.title,
    description,
    alternates: alternatesFor(lang, projectPaths(slug)),
    openGraph: {
      type: "article",
      title: `${project.title} — IGGOW`,
      description,
      ...(project.cover?.startsWith("http") ? { images: [{ url: `${project.cover}?w=1200&h=630&fit=crop` }] } : {}),
    },
  };
}

export default async function CaseStudy({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const data = await getProject(slug);
  if (!data) notFound();
  const { project, next } = data;
  const dict = getDictionary(lang);
  const settings = await getSettings();
  const c = dict.case;

  const sections = [
    { title: c.sections[0], text: t(project.challenge, lang) },
    { title: c.sections[1], text: t(project.strategy, lang) },
    { title: c.sections[2], text: t(project.solution, lang) },
  ].filter((s) => s.text);

  return (
    <>
      <main id="main" className="container page-top">
        <article>
          <Link href={href(lang, "work")} className="back-link">
            <span aria-hidden="true">←</span> {c.back}
          </Link>
          {t(project.tags, lang) ? <p className="case-tags">{t(project.tags, lang)}</p> : null}
          <h1 className="page-title">{project.title}</h1>

          <dl className="case-meta">
            <div>
              <dt>{c.client}</dt>
              <dd>{project.client || project.title}</dd>
            </div>
            <div>
              <dt>{c.role}</dt>
              <dd>{t(project.role, lang)}</dd>
            </div>
            <div>
              <dt>{c.year}</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>

          <figure className="case-cover">
            {project.cover ? (
              <Image
                src={project.cover}
                alt={project.coverAlt || project.title}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1216px"
                style={{ objectFit: "cover" }}
                placeholder={project.lqip ? "blur" : "empty"}
                blurDataURL={project.lqip || undefined}
              />
            ) : (
              <span className="card-placeholder" aria-hidden="true">
                {project.title}
              </span>
            )}
          </figure>

          {sections.map((s, i) => (
            <section key={s.title} className="case-section">
              <div>
                <span className="case-section-num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{s.title}</h2>
              </div>
              <p>{s.text}</p>
            </section>
          ))}

          {project.results.length > 0 ? (
            <section className="case-section">
              <div>
                <span className="case-section-num">{String(sections.length + 1).padStart(2, "0")}</span>
                <h2>{c.sections[3]}</h2>
              </div>
              <ul className="results">
                {project.results.map((r) => (
                  <li key={r.value + t(r.label, lang)}>
                    <strong>{r.value}</strong>
                    <span>{t(r.label, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>

        {next.slug !== project.slug ? (
          <Link href={projectHref(lang, next.slug)} className="next-project">
            <div>
              <p className="label">{c.nextLabel}</p>
              <p className="next-project-title">{next.title}</p>
            </div>
            <span className="cta" aria-hidden="true">
              {c.nextLink} <span>→</span>
            </span>
          </Link>
        ) : null}
      </main>
      <div className="container">
        <Footer dict={dict} settings={settings} />
      </div>
    </>
  );
}
