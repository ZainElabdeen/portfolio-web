import Image from "next/image";
import Link from "next/link";

import SystemMap from "@/components/site/system-map";
import { getCover, type Project } from "@/content/projects";

export default function ProjectRow({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;
  const cover = getCover(project);

  return (
    <article
      className={`grid items-center gap-8 md:gap-14 ${project.featured ? "md:grid-cols-2" : "md:grid-cols-[2fr_3fr]"}`}
    >
      <div className={project.featured ? "" : "md:order-2"}>
        <h3
          className={`font-medium leading-tight tracking-tight ${project.featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          <Link href={href} className="decoration-saffron decoration-4 underline-offset-8 hover:underline">
            {project.name}
          </Link>
        </h3>
        <p className={`mt-4 max-w-[34rem] leading-relaxed ${project.featured ? "text-lg" : ""}`}>
          {project.summary}
        </p>
        <p className="mt-3 max-w-[34rem] leading-relaxed text-quiet">{project.role}</p>
        <Link
          href={href}
          className="mt-5 inline-block font-medium text-petrol underline underline-offset-8"
        >
          Read the case study<span className="sr-only">: {project.name}</span>
        </Link>
      </div>
      {cover ? (
        // The text links lead to the same page, so this one stays out of the tab order.
        <Link href={href} tabIndex={-1} aria-hidden>
          <Image
            src={cover.src}
            alt=""
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 768px) 560px, 100vw"
            className="rounded-lg border border-line"
          />
        </Link>
      ) : (
        <SystemMap project={project} />
      )}
    </article>
  );
}
