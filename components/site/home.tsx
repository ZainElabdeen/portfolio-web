import Image from "next/image";

import EarlierRoles from "@/components/site/earlier-roles";
import ProjectRow from "@/components/site/project-row";
import SiteShell from "@/components/site/site-shell";
import { experience as allRoles, profile, type Role } from "@/content/profile";
import { getSiteContent } from "@/lib/site-content";

const heading = "text-2xl font-medium tracking-tight sm:text-3xl";
const section = "mx-auto max-w-6xl scroll-mt-6 px-5 pt-24 sm:px-8 sm:pt-32";

const recentIds = allRoles.slice(0, allRoles.findIndex((role) => role.id === "sphere-it") + 1).map(({ id }) => id);
const year = (date: string) => date.slice(-4);

function RoleItem({ role }: { role: Role }) {
  return (
    <li id={role.id} className="grid scroll-mt-6 gap-x-10 gap-y-4 py-8 md:grid-cols-[14rem_1fr]">
      <p className="text-quiet">
        {role.start} to {role.end}
      </p>
      <div>
        <h3 className="text-xl font-medium">{role.company}</h3>
        <p className="mt-1 text-quiet">
          {role.title}, {role.place}
        </p>
        <ul className="mt-4 max-w-[44rem] list-disc space-y-2 ps-5 leading-relaxed marker:text-petrol">
          {role.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default async function SiteHome() {
  const { about, projects, skills, experience, education } = await getSiteContent();
  const recent = experience.filter(({ id }) => recentIds.includes(id));
  const earlier = experience.filter(({ id }) => !recentIds.includes(id));

  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-4 sm:px-8 sm:pt-16 md:grid-cols-[1fr_auto] md:gap-14 lg:gap-24">
        <div>
          <h1 className="text-balance text-[1.7rem] font-medium leading-[1.2] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {profile.headline}
          </h1>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-medium text-petrol">
            {profile.highlights.map((highlight, index) => (
              <li key={highlight} className="flex gap-x-3">
                {highlight}
                {index < profile.highlights.length - 1 && <span aria-hidden>·</span>}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-quiet">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-petrol"
            >
              Email me
            </a>
            <a
              href={profile.cv}
              download="Zainelabdeen-Elgraeed-CV.pdf"
              className="py-3 font-medium text-petrol underline underline-offset-8"
            >
              Download CV
            </a>
          </div>
        </div>
        <Image
          src={profile.photo}
          alt={profile.name}
          width={560}
          height={560}
          sizes="(min-width: 768px) 320px, 96px"
          priority
          className="order-first size-24 rounded-3xl object-cover md:order-none md:size-72 md:rounded-[1.75rem] lg:size-80"
        />
      </section>

      {projects.length > 0 && (
        <section id="work" className={section} aria-labelledby="work-heading">
          <h2 id="work-heading" className={heading}>
            Work
          </h2>
          <div className="mt-12 space-y-20 sm:space-y-28">
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section id="experience" className={section} aria-labelledby="experience-heading">
          <h2 id="experience-heading" className={heading}>
            Experience
          </h2>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {recent.map((role) => (
              <RoleItem key={role.id} role={role} />
            ))}
          </ol>
          {earlier.length > 0 && (
            <EarlierRoles
              summary={`Earlier roles, ${year(earlier[earlier.length - 1].start)} to ${year(earlier[0].end)}`}
            >
              <ol className="divide-y divide-line border-t border-line">
                {earlier.map((role) => (
                  <RoleItem key={role.id} role={role} />
                ))}
              </ol>
            </EarlierRoles>
          )}
        </section>
      )}

      {skills.length > 0 && (
        <section className={section} aria-labelledby="skills-heading">
          <h2 id="skills-heading" className={heading}>
            Skills
          </h2>
          <dl className="mt-10 grid gap-x-14 gap-y-9 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.id}>
                <dt className="text-lg font-medium">{group.name}</dt>
                <dd className="mt-2 leading-relaxed text-quiet">{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {about && (
        <section className={section} aria-labelledby="about-heading">
          <h2 id="about-heading" className={heading}>
            About
          </h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[42rem] text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
          <dl className="mt-8 space-y-3">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="sm:flex sm:gap-4">
                <dt className="text-quiet sm:w-56 sm:shrink-0">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {education && (
        <section className={section} aria-labelledby="education-heading">
          <h2 id="education-heading" className={heading}>
            Education
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            {education.degree}, {education.school}, {education.years}
          </p>
          {education.publication && (
            <p className="mt-3 max-w-[42rem] leading-relaxed text-quiet">
              Published paper: {education.publication}
            </p>
          )}
          {education.certificates.length > 0 && (
            <>
              <h3 className="mt-10 text-xl font-medium">Certificates</h3>
              <ul className="mt-4 grid gap-x-14 gap-y-2 text-quiet sm:grid-cols-2">
                {education.certificates.map((certificate) => (
                  <li key={certificate}>{certificate}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </SiteShell>
  );
}
