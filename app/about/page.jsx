import Icon from "../../components/Icon";
import CopyEmail from "../../components/CopyEmail";
import { Text } from "../../components/Language";
import { profile } from "../../data/site";

export const metadata = { title: "关于" };

const skills = [
  ["语言与框架", "Languages & frameworks", ["TypeScript / JavaScript", "React", "Next.js", "React Native"]],
  ["工程化", "Engineering", ["Tailwind", ["ESLint + TypeScript 规范", "ESLint + TypeScript conventions"], ["Git / PR 流程", "Git / PR workflows"], "CI/CD", "Docker"]],
  ["大模型前端", "LLM interfaces", [["Next.js Route Handlers（BFF 层）", "Next.js Route Handlers (BFF layer)"], "Vercel AI SDK", ["SSE 流式链路", "SSE streaming"]]],
  ["数据与可视化", "Data & visualisation", ["Prisma", "PostgreSQL / pgvector", "ECharts", "Ant Design"]],
];

export default function AboutPage() {
  return <article className="wrap about">
    <header className="profile panel">
      <img className="avatar" src="/portfolio/avatar.jpg" width="84" height="84" alt=""/>
      <div><div className="identity"><h1>{profile.site}</h1><span>{profile.handle}</span></div>
        <p><Text zh="AI 应用开发 / 前端开发 · 杭州电子科技大学 电气工程及其自动化（本科）" en="AI applications / Frontend development · Hangzhou Dianzi University, BEng in Electrical Engineering and Automation"/></p>
        <p className="dates"><Icon name="pin"/><time dateTime="2028-06">2024.09 — 2028.06</time></p>
        <div className="contacts"><CopyEmail email={profile.email}/><a className="contact-button primary" href={profile.github}><Icon name="github"/>GitHub</a></div>
      </div>
    </header>
    <section className="bio panel"><h2 className="overline"><Text zh="自我介绍" en="Introduction"/></h2><p><Text zh="你好，我是Nangoo。" en="Hi, I’m Nangoo."/></p></section>
    <section className="skills"><h2 className="overline"><Text zh="技能" en="Skills"/></h2><div className="skill-grid">
      {skills.map(([zh, en, items]) => <section key={zh}><h3><Text zh={zh} en={en}/></h3><ul className="tags">
        {items.map(item => Array.isArray(item) ? <li key={item[0]}><Text zh={item[0]} en={item[1]}/></li> : <li key={item}>{item}</li>)}
      </ul></section>)}
    </div></section>
  </article>;
}
