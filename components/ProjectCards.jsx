"use client";

import Link from "next/link";
import Icon from "./Icon";
import { useLanguage } from "./Language";

export default function ProjectCards({ projects }) {
  const english = useLanguage().language === "en";
  return <div className="projects-grid">{projects.map(project => {
    const copy = english ? project.en : project;
    const path = `/projects/${project.slug}`;
    return (
      <article className="project panel" key={project.slug}>
        <header className="card-top">
          <span className="project-kind">{copy.category}</span>
          <div className="card-tools">
            {project.source && <a href={project.source} aria-label={`${copy.name} ${english ? "source code" : "源码"}`}><Icon name="github"/></a>}
            {project.demo && <a href={project.demo} aria-label={`${copy.name} ${english ? "live demo" : "在线演示"}`}>↗</a>}
          </div>
        </header>
        <h2><Link href={path}>{copy.name}</Link></h2>
        <p>{copy.summary}</p>
        <ul className="tags">{(copy.stack ?? project.stack).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <Link className="project-entry" href={path} aria-label={`${english ? "View project" : "查看项目"} · ${copy.name}`}>
          {english ? "View details" : "查看详情"} <span aria-hidden="true">→</span>
        </Link>
      </article>
    );
  })}</div>;
}
