import { notFound } from "next/navigation";

import { getProject, projects } from "@/content/projects";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = "Project name and summary";
export const size = shareImageSize;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectShareImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return shareImage({ heading: project.name, text: project.summary });
}
