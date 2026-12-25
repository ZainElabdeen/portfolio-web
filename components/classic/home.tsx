import About from "@/components/classic/about";
import Education from "@/components/classic/education";
import Experience from "@/components/classic/experience";
import Footer from "@/components/classic/footer";
import Header from "@/components/classic/header";
import Intro from "@/components/classic/intro";
import Projects from "@/components/classic/projects";
import SectionDivider from "@/components/classic/section-divider";
import type { SectionName } from "@/components/classic/sections";
import ClassicShell from "@/components/classic/shell";
import Skills from "@/components/classic/skills";
import { getSiteContent } from "@/lib/site-content";
import ActiveSectionProvider from "@/providers/active-section-provider";

export default async function ClassicHome() {
  const { about, projects, skills, experience, education } = await getSiteContent();
  const sections: SectionName[] = ["Home"];
  if (about) sections.push("About");
  if (projects.length > 0) sections.push("Projects");
  if (skills.length > 0) sections.push("Skills");
  if (experience.length > 0) sections.push("Experience");
  if (education) sections.push("Education");

  return (
    <ClassicShell>
      <ActiveSectionProvider>
        <Header sections={sections} />
        <main className="flex flex-col items-center px-4 pt-28 sm:pt-36">
          <Intro />
          <SectionDivider />
          {about && <About />}
          {projects.length > 0 && <Projects projects={projects} />}
          {skills.length > 0 && <Skills skills={skills} />}
          {experience.length > 0 && <Experience experience={experience} />}
          {education && <Education education={education} />}
        </main>
        <Footer />
      </ActiveSectionProvider>
    </ClassicShell>
  );
}
