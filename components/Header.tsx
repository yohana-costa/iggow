"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/dictionary";
import { href, type Locale, type PageKey } from "@/lib/i18n";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  langSwitch: Dictionary["langSwitch"];
};

const tabs: Exclude<PageKey, "home">[] = ["work", "about", "contact"];

/** Maps the current URL to the same page in the other language. */
function switchPath(pathname: string, to: Locale): string {
  const en = pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
  const pairs: [string, string][] = [
    ["/work", "/pt/projetos"],
    ["/about", "/pt/sobre"],
    ["/contact", "/pt/contacto"],
  ];
  if (to === "pt") {
    for (const [e, p] of pairs) if (en === e || en.startsWith(`${e}/`)) return en.replace(e, p);
    return "/pt";
  }
  for (const [e, p] of pairs) if (pathname === p || pathname.startsWith(`${p}/`)) return pathname.replace(p, e);
  return "/";
}

/** Static pages are prerendered at their internal path (/en/work, /pt/about): map to the public URL. */
function publicPath(path: string): string {
  if (path === "/en" || path.startsWith("/en/")) return path.slice(3) || "/";
  return path
    .replace(/^\/pt\/work(?=\/|$)/, "/pt/projetos")
    .replace(/^\/pt\/about(?=\/|$)/, "/pt/sobre")
    .replace(/^\/pt\/contact(?=\/|$)/, "/pt/contacto");
}

export function Header({ lang, nav, langSwitch }: Props) {
  const pathname = publicPath(usePathname() || "/");
  const other: Locale = lang === "en" ? "pt" : "en";

  return (
    <header className="site-header">
      <Link href={href(lang, "home")} className="wordmark" aria-label="IGGOW — Home">
        IGGOW
      </Link>

      <nav className="nav-pill" aria-label="Main">
        {tabs.map((tab) => {
          const target = href(lang, tab);
          const active = pathname === target || pathname.startsWith(`${target}/`);
          return (
            <Link key={tab} href={target} className="nav-tab" data-active={active} aria-current={active ? "page" : undefined}>
              {nav[tab]}
            </Link>
          );
        })}
      </nav>

      <Link href={switchPath(pathname, other)} className="lang-switch" hrefLang={other === "pt" ? "pt-BR" : "en"} aria-label={langSwitch.aria}>
        {langSwitch.label}
      </Link>
    </header>
  );
}
