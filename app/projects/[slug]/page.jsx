import { notFound } from "next/navigation";
import ProjectDetail from "../../../components/ProjectDetail";
import { projects } from "../../../data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }) {
  const project = await getProject(params);
  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({ params }) {
  return <ProjectDetail project={await getProject(params)} />;
}
