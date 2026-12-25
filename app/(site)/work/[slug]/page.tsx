import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ScreenImage from "@/components/site/screen-image";
import SystemMap from "@/components/site/system-map";
import { profile } from "@/content/profile";
import { getCover, projects as allProjects } from "@/content/projects";
import { getSiteContent } from "@/lib/site-content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

/** Empty for a project that is hidden, so its page is "not found". */
async function load(params: Props["params"]) {
  const { slug } = await params;
  const { projects } = await getSiteContent();
  const index = projects.findIndex((project) => project.slug === slug);
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await load(params);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      siteName: profile.name,
      title: `${project.name} | ${profile.name}`,
      description: project.summary,
    },
  };
}

const heading = "text-2xl font-medium tracking-tight sm:text-3xl";

export default async function ProjectPage({ params }: Props) {
  const { project, next } = await load(params);
  if (!project) notFound();

  const cover = getCover(project);
  const screens = project.screens?.filter((screen) => screen !== cover) ?? [];
  const facts = [
    { label: "My role", value: project.role },
    { label: "Period", value: project.period },
    { label: "Status", value: project.status },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-16">
      <h1 className="max-w-[48rem] text-balance text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
        {project.name}
      </h1>
      <p className="mt-6 max-w-[42rem] text-xl leading-relaxed text-quiet">
        {project.summary}
      </p>

      <dl className="mt-12 grid gap-x-12 gap-y-6 border-y border-line py-8 md:grid-cols-[2fr_1fr_1fr]">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-quiet">{fact.label}</dt>
            <dd className="mt-1 leading-relaxed">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {cover && <ScreenImage screen={cover} priority />}

      <div className="mt-16 grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <h2 className={heading}>The problem</h2>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed">{project.problem}</p>

          <h2 className={`${heading} mt-16`}>What I did</h2>
          <dl className="mt-6 max-w-[40rem] space-y-8">
            {project.work.map((item) => (
              <div key={item.title}>
                <dt className="text-lg font-medium">{item.title}</dt>
                <dd className="mt-2 leading-relaxed">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="self-start lg:sticky lg:top-8">
          <h2 className={heading}>How it fits together</h2>
          <div className="mt-6">
            <SystemMap project={project} />
          </div>
          <h2 className="mt-10 text-lg font-medium">Built with</h2>
          <p className="mt-2 leading-relaxed text-quiet">{project.stack.join(", ")}</p>
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mt-6 inline-block font-medium text-petrol underline underline-offset-8"
            >
              {link.label}
            </a>
          ))}
        </aside>
      </div>

      {screens.length > 0 && (
        <section aria-labelledby="screens-heading" className="mt-20">
          <h2 id="screens-heading" className={heading}>
            Screens
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
            {screens.map((screen) => (
              <ScreenImage key={screen.src} screen={screen} />
            ))}
          </div>
        </section>
      )}

      {next !== project && (
        <nav aria-label="More work" className="mt-20 border-t border-line pt-8">
          <p className="text-quiet">Next project</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-2 inline-block text-2xl font-medium decoration-saffron decoration-4 underline-offset-8 hover:underline"
          >
            {next.name}
          </Link>
        </nav>
      )}
    </article>
  );
}
