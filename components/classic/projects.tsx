"use client";

import ProjectItem from "@/components/classic/project-item";
import SectionHeading from "@/components/classic/section-heading";
import { getCover, type Project } from "@/content/projects";
import { useSectionInView } from "@/hooks/use-section-in-view";

const Projects = ({ projects }: { projects: readonly Project[] }) => {
  const { ref } = useSectionInView("Projects");

  return (
    <section className="mb-28 scroll-mt-28" id="projects" ref={ref}>
      <SectionHeading>My projects</SectionHeading>
      <div>
        {projects.map((project) => (
          <ProjectItem
            key={project.slug}
            title={project.name}
            description={project.summary}
            tags={project.stack}
            image={getCover(project)}
            link={project.links?.[0]?.href}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
