import { Text } from "../../components/Language";
import ProjectCards from "../../components/ProjectCards.jsx";
import { projects } from "../../data/site.js";

export const metadata = { title: "项目" };

export default function ProjectsPage() {
  return <section className="wrap section"><header className="page-title"><p className="overline"><Text zh="在做的事" en="What I’m building"/></p><h1><Text zh="项目" en="Projects"/></h1><p><Text zh="从教师备课，到在杭州找家教。" en="Tools for planning maths lessons and finding tutoring work in Hangzhou."/></p></header><ProjectCards projects={projects} /></section>;
}
