import { requireAdmin } from "@/lib/auth";
import prisma from "@/prisma/client";
import ExperienceTable from "./experience-table";

const ExperiencePage = async () => {
  await requireAdmin();

  const experiences = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });

  return <ExperienceTable experiences={experiences} />;
};

export default ExperiencePage;
