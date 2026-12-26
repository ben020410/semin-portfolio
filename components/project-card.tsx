import { CampusVisitors } from "./campus-visitors";
import type { ProjectEntry as Project } from "@/lib/projects";
import { ArrowUpRight } from "lucide-react";

const shortDescriptions: Record<string, string> = {
  "zero-shot-navigation": "A robot uses panoramic views to find objects in unfamiliar rooms.",
  "vision-robot-calibration": "3D measurements align the camera and robot coordinate systems.",
  "3nu": "Explore SNU’s Gwanak campus on foot or by bus in a 3D web tour.",
  "vpp-v2g": "A simulation tests how commuter EVs could bring surplus power to Seoul.",
  "multimodal-storybook": "A portrait and a few details turn the reader into a storybook character.",
};

export function ProjectCard({ project: p, number, compact = false }: {
  project: Project;
  number: number;
  compact?: boolean;
}) {
  const href = `/projects/${p.slug}`;
  return (
    <article className="project-card">
      <a href={href} className="project-visual project-cover" data-cover={p.slug} aria-label={`Explore ${p.title}`}>
        <img src={p.image} alt={p.imageAlt} width="944" height="502" loading="lazy" className={p.kind === "campus" ? "photo" : "diagram"} />
        <span className="project-index">0{number}</span>
        <span className="image-tag">{p.category}</span>
      </a>
      <div className="project-body">
        {!compact && <div className="project-meta"><span>{p.venue}</span><span>{p.year}</span></div>}
        <h3><a href={href}>{p.title}{compact && <ArrowUpRight size={19} aria-hidden="true" />}</a></h3>
        <p>{compact ? shortDescriptions[p.slug] ?? p.summary : p.summary}</p>
        {!compact && (
          <div className="contribution-preview">
            <span className="mono">MY CONTRIBUTION</span>
            <p>{p.contribution}</p>
          </div>
        )}
        <div className="project-outcome">
          <strong>{p.kind === "campus" ? <CampusVisitors /> : p.outcome}</strong>
          <span>{p.resultLabel}</span>
        </div>
        {!compact && (
          <div className="card-bottom">
            <span>{p.tags.slice(0, 2).join(" / ")}</span>
            <a href={href} className="inline-link">Explore project</a>
          </div>
        )}
      </div>
    </article>
  );
}
