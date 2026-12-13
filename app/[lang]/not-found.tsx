import Link from "next/link";
import { getDictionary } from "@/lib/dictionary";

// not-found.tsx gets no params; the English copy doubles as the PT fallback line.
export default function NotFound() {
  const en = getDictionary("en").notFound;
  const pt = getDictionary("pt").notFound;
  return (
    <main id="main" className="container not-found">
      <p className="label">404</p>
      <h1 className="page-title">{en.title}</h1>
      <p className="page-lead">
        {en.text}
        <br />
        <span lang="pt-BR" style={{ color: "var(--gray-light)" }}>
          {pt.text}
        </span>
      </p>
      <Link href="/" className="cta">
        {en.cta} <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
