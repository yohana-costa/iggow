import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { projectHref, type Locale } from "@/lib/i18n";

export type CardProject = Pick<Project, "slug" | "title" | "categories" | "cover" | "coverAlt" | "lqip"> & { tags: string };

export function ProjectCard({ project, lang, priority = false }: { project: CardProject; lang: Locale; priority?: boolean }) {
  return (
    <Link href={projectHref(lang, project.slug)} className="card">
      {project.cover ? (
        <Image
          src={project.cover}
          alt={project.coverAlt || project.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1440px) 39vw, 562px"
          className="card-image"
          priority={priority}
          placeholder={project.lqip ? "blur" : "empty"}
          blurDataURL={project.lqip || undefined}
        />
      ) : (
        <span className="card-placeholder" aria-hidden="true">
          {project.title}
        </span>
      )}
      <span className="card-meta">
        <span className="card-pill card-pill--title">{project.title}</span>
        {project.tags ? <span className="card-pill">{project.tags}</span> : null}
      </span>
    </Link>
  );
}
