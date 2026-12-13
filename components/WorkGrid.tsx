"use client";

import { useState } from "react";
import type { Category } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { ProjectCard, type CardProject } from "./ProjectCard";

type Filter = "all" | Category;
const order: Filter[] = ["all", "product", "brand", "digital"];

type Props = {
  lang: Locale;
  projects: CardProject[];
  labels: Dictionary["work"];
  heading: "h1" | "h2";
  title: string;
  intro?: string;
};

export function WorkGrid({ lang, projects, labels, heading: Heading, title, intro }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories?.includes(filter));

  return (
    <>
      <div className="section-head">
        <div>
          <Heading className="section-title">{title}</Heading>
          {intro ? <p className="section-intro">{intro}</p> : null}
        </div>
        <div className="filters" role="group" aria-label={title}>
          {order.map((key) => (
            <button key={key} type="button" className="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {labels.filters[key]}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="work-grid">
          {visible.map((project, i) => (
            <ProjectCard key={project.slug} project={project} lang={lang} priority={i < 2} />
          ))}
        </div>
      ) : (
        <p className="empty">{labels.empty}</p>
      )}
    </>
  );
}
