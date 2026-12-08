import { ArrowUpRight } from "lucide-react";

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: readonly string[];
  href: string;
  linkLabel: string;
  tone: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-${project.tone} reveal-item`}>
      <div className="project-art" aria-hidden="true">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-core"><span>{project.number}</span></div>
        <span className="art-cross cross-one">✳</span>
        <span className="art-cross cross-two">✧</span>
      </div>
      <div className="project-body">
        <div className="project-overline"><span>{project.category}</span><span>{project.number}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
          {project.linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
