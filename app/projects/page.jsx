import { Text } from "../../components/Language";
import ProjectCards from "../../components/ProjectCards.jsx";
import { projects } from "../../data/site.js";

export const metadata = { title: "项目" };

export default function ProjectsPage() {
  return <section className="wrap section"><header className="page-title"><h1><Text zh="项目" en="Projects"/></h1><p><Text zh="从安排一天的工作，到整理一份试卷、找到一份家教。" en="Tools for planning a day, preparing a maths lesson and finding tutoring work in Hangzhou."/></p></header><ProjectCards projects={projects} /></section>;
}
