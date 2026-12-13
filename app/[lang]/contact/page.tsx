import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { getSettings } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { alternatesFor, pagePaths, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  return {
    title: dict.nav.contact,
    description: dict.seo.contactDescription,
    alternates: alternatesFor(lang, pagePaths("contact")),
    openGraph: { title: `${dict.nav.contact} — IGGOW`, description: dict.seo.contactDescription },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = (await params).lang as Locale;
  const dict = getDictionary(lang);
  const settings = await getSettings();
  const c = dict.contact;

  return (
    <>
      <main id="main" className="container page-top">
        <h1 className="page-title">{c.title}</h1>
        <p className="page-lead">{c.subtitle}</p>

        <div className="contact-layout">
          <ContactForm lang={lang} copy={c} email={settings.email} />

          <aside aria-label={c.sidebar.email}>
            <dl className="contact-aside">
              <div>
                <dt>{c.sidebar.email}</dt>
                <dd>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </dd>
              </div>
              <div>
                <dt>{c.sidebar.location}</dt>
                <dd>{c.locationValue}</dd>
              </div>
              <div>
                <dt>{c.sidebar.hours}</dt>
                <dd>{c.hoursValue}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </main>
      <div className="container">
        <Footer dict={dict} settings={settings} showCta={false} />
      </div>
    </>
  );
}
