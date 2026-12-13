"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "../data/site";
import { useLanguage } from "./Language";
import Icon from "./Icon";

const items = [["/", "首页", "Home"], ["/projects", "项目", "Projects"], ["/about", "关于", "About"]];

export default function Nav() {
  const pathname = usePathname();
  const { language, chooseLanguage } = useLanguage();
  const english = language === "en";
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);
  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setDark(nextTheme === "dark");
    try { localStorage.setItem("nangoo-theme", nextTheme); } catch {}
  }
  return (
    <header className="mast"><div className="wrap nav-inner">
      <Link className="brand" href="/"><img src="/portfolio/avatar.jpg" alt="" width="32" height="32"/>{profile.site}</Link>
      <nav aria-label={english ? "Main navigation" : "主导航"}>
        {items.map(([href, zh, en]) => <Link key={href} className="nav-link" href={href} aria-current={pathname === href ? "page" : href === "/projects" && pathname.startsWith("/projects/") ? "location" : undefined}>{english ? en : zh}</Link>)}
      </nav>
      <div className="nav-tools">
        <button className="theme-switch" aria-label={english ? "Dark mode" : "深色模式"} aria-pressed={dark} onClick={toggleTheme}><Icon name={dark ? "sun" : "moon"}/></button>
        <div className="language-switch" role="group" aria-label={english ? "Language" : "语言"}>
          <button lang="zh-CN" aria-pressed={!english} onClick={() => chooseLanguage("zh")}>中文</button>
          <button lang="en" aria-pressed={english} onClick={() => chooseLanguage("en")}>EN</button>
        </div>
      </div>
    </div></header>
  );
}
