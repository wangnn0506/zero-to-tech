"use client";

import Icon from "./Icon";
import { useLanguage, Text } from "./Language";

export default function ProjectCards({ projects }) {
  const english = useLanguage().language === "en";
  return <div className="projects-grid">{projects.map(project => {
    const copy = english ? project.en : project;
    return (
      <article className="project panel" key={project.slug}>
        <header><h2>{copy.name}</h2>{project.source && <a href={project.source} aria-label={`${copy.name} ${english ? "source code" : "源码"}`}><Icon name="github"/></a>}</header>
        <p>{copy.summary}</p>
        <ul className="tags"><li className="type">{copy.category}</li>{(copy.stack ?? project.stack).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <details>
          <summary><Text zh="查看详情 ↗" en="View details ↗"/></summary>
          <h3><Text zh="我的职责" en="My role"/></h3><p>{copy.role}</p>
          <dl>{copy.features.map(([name,text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          <h3><Text zh="当前进度" en="Current status"/></h3><p>{copy.scope}</p>
        </details>
      </article>
    );
  })}</div>;
}
