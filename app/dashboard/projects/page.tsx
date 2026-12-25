import { requireAdmin } from "@/lib/auth";
import prisma from "@/prisma/client";
import ProjectTable from "./project-table";

const ProjectsPage = async () => {
  await requireAdmin();

  const projects = await prisma.project.findMany({ orderBy: { id: "desc" } });

  return <ProjectTable projects={projects} />;
};

export default ProjectsPage;
