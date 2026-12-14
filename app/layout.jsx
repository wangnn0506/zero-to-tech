import Link from "next/link";
import { profile } from "../data/site.js";
import { LanguageProvider, Text } from "../components/Language";
import Nav from "../components/Nav.jsx";
import HomeFiling from "../components/HomeFiling.jsx";
import Starfield from "../components/Starfield.jsx";
import "../css/reset.css";

import "../css/portfolio.css";

export const metadata = {
  title: { default: "Nangoo · 个人技术作品集", template: "%s · Nangoo" },
  description: "Nangoo 的个人技术作品集，收录 AI 手账日笺、高中数学工作台 iMath 和杭州家教地图 Tutor Map。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("nangoo-theme") === "light") {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}
        ` }} />
      </head>
      <body>
        <LanguageProvider><div className="app-shell">
          <Starfield />
          <a className="skip" href="#main"><Text zh="跳到主要内容" en="Skip to content"/></a>
          <Nav />
          <div className="page-shell">
            <main id="main" className="page-content">{children}</main>
          </div>
          <footer className="site-footer">
            <div className="footer-inner">
              <div><small>© {new Date().getFullYear()} {profile.site}</small></div>
              <div className="inline-links"><a href={profile.github}>GitHub ↗</a><Link href="/about"><Text zh="关于" en="About"/></Link></div>
              <HomeFiling />
            </div>
          </footer>
        </div></LanguageProvider>
      </body>
    </html>
  );
}
