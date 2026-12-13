"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "./Language";
import Icon from "./Icon";

function RepositoryFacts({ project, english }) {
  const [info, setInfo] = useState(project.repoInfo);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const repoPath = new URL(project.source).pathname;
        const response = await fetch(`https://api.github.com/repos${repoPath}`, { signal: controller.signal });
        if (!response.ok) return;
        const { language, pushed_at, stargazers_count } = await response.json();
        if (typeof pushed_at !== "string" || !Number.isInteger(stargazers_count)) return;
        setInfo({ language: language ?? project.repoInfo.language, pushedAt: pushed_at.slice(0, 10), stars: stargazers_count });
      } catch {
        // Keep the published repository snapshot when GitHub is unavailable.
      }
    }
    refresh();
    return () => controller.abort();
  }, [project.source, project.repoInfo]);

  return <dl className="repo-facts">
    <div><dt>{english ? "Language" : "主要语言"}</dt><dd>{info.language}</dd></div>
    <div><dt>{english ? "Last push" : "最近推送"}</dt><dd><time dateTime={info.pushedAt}>{info.pushedAt}</time></dd></div>
    <div><dt>GitHub Stars</dt><dd><Icon name="star"/>{info.stars}</dd></div>
  </dl>;
}

export default function ProjectDetail({ project }) {
  const english = useLanguage().language === "en";
  const copy = english ? project.en : project;
  useEffect(() => {
    document.title = `${copy.name} · Nangoo`;
  }, [copy.name]);
  return <article className="project-detail wrap">
    <Link className="project-back" href="/projects"><span aria-hidden="true">←</span> {english ? "All projects" : "全部项目"}</Link>
    <header className="detail-hero">
      <span className="project-kind">{copy.category}</span>
      <h1>{copy.name}</h1>
      <p>{copy.intro ?? copy.summary}</p>
      <div className="project-actions">
        {project.source && <a className="contact-button" href={project.source}><Icon name="github"/>{english ? "Source on GitHub" : "GitHub 源码"}</a>}
        {project.demo && <a className="contact-button primary" href={project.demo}>{english ? "Live demo" : "在线演示"} ↗</a>}
      </div>
    </header>
    {project.repoInfo && <RepositoryFacts key={project.slug} project={project} english={english}/>}
    <div className="detail-body">
      <section className="project-highlights">
        <h2>{english ? "Highlights" : "项目要点"}</h2>
        <dl>{copy.features.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <aside className="project-notes">
        <section><h2>{english ? "Tech stack" : "技术栈"}</h2><ul className="tags">{(copy.stack ?? project.stack).map(tag => <li key={tag}>{tag}</li>)}</ul></section>
        <section><h2>{english ? "My role" : "我的职责"}</h2><p>{copy.role}</p></section>
        <section><h2>{english ? "Current status" : "当前进度"}</h2><p>{copy.scope}</p></section>
      </aside>
    </div>
    {project.preview && <figure className="project-preview">
      <figcaption>{english ? "Dayfolio desktop window" : "日笺桌面窗口"}</figcaption>
      <img src={project.preview} width="1240" height="880" loading="lazy" alt={english ? "Dayfolio with its calendar, task list, focus timer and chat input" : "日笺的日历、待办列表、番茄钟和聊天输入框"}/>
    </figure>}
  </article>;
}
