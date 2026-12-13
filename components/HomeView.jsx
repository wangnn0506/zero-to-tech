import { Text } from "./Language";
import Link from "next/link";
import { profile, projects } from "../data/site";
import ProjectCards from "./ProjectCards";

export default function HomeView() {
  return <>
    <header className="hero"><div className="hero-content">
      <p className="overline">Frontend development · AI applications</p>
      <h1>{profile.site}</h1>
      <ul className="directions">
        <li><Text zh="前端开发" en="Frontend development"/></li>
        <li><Text zh="AI 应用" en="AI applications"/></li>
      </ul>
    </div><a href="#selected" className="scroll">Scroll<span>↓</span></a></header>
    <section id="selected" className="wrap section featured"><div className="section-heading"><h2><Text zh="精选项目" en="Featured projects"/></h2><Link href="/projects"><Text zh="全部项目 ↗" en="All projects ↗"/></Link></div><ProjectCards projects={projects}/></section>
  </>;
}
