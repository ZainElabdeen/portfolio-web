import { education, experience, skills, type Certificate, type Role } from "@/content/profile";
import { projects, type Project } from "@/content/projects";

/**
 * The parts of the public site the owner can turn on and off in the dashboard. The text itself
 * stays in `content/`. Keys are stored in the database, so changing an id here shows the item again.
 */
export const contentGroups = [
  {
    title: "Sections",
    items: [
      { key: "section:about", label: "About me" },
      { key: "section:projects", label: "Projects" },
      { key: "section:skills", label: "Skills" },
      { key: "section:experience", label: "Experience" },
      { key: "section:education", label: "Education and certificates" },
    ],
  },
  {
    title: "Projects",
    items: projects.map(({ slug, name }) => ({ key: `project:${slug}`, label: name })),
  },
  {
    title: "Experience",
    items: experience.map(({ id, company, title }) => ({ key: `role:${id}`, label: `${company}, ${title}` })),
  },
  {
    title: "Skills",
    items: skills.map(({ id, name }) => ({ key: `skill:${id}`, label: name })),
  },
  {
    title: "Certificates and paper",
    items: [
      ...education.certificates.map((item) => ({ key: `certificate:${item.id}`, label: certificateText(item) })),
      { key: "publication", label: `Published paper: ${education.publication}` },
    ],
  },
];

export const contentKeys = new Set(contentGroups.flatMap(({ items }) => items.map(({ key }) => key)));

export function certificateText({ name, issuer, year }: Certificate) {
  return `${name}, ${issuer} (${year})`;
}

export type Education = {
  degree: string;
  school: string;
  years: string;
  certificates: readonly string[];
  publication: string | null;
};

export type SiteContent = {
  about: boolean;
  projects: readonly Project[];
  experience: readonly Role[];
  skills: readonly { id: string; name: string; items: string }[];
  /** Null when the whole section is off. */
  education: Education | null;
};

/** The public content without the hidden parts. A list is empty when its section is off. */
export function visibleContent(hiddenKeys: Iterable<string>): SiteContent {
  const hidden = new Set(hiddenKeys);
  const shown = (key: string) => !hidden.has(key);
  const list = <T>(section: string, items: readonly T[], key: (item: T) => string) =>
    shown(`section:${section}`) ? items.filter((item) => shown(key(item))) : [];

  return {
    about: shown("section:about"),
    projects: list("projects", projects, ({ slug }) => `project:${slug}`),
    experience: list("experience", experience, ({ id }) => `role:${id}`),
    skills: list("skills", skills, ({ id }) => `skill:${id}`),
    education: shown("section:education")
      ? {
          degree: education.degree,
          school: education.school,
          years: education.years,
          certificates: education.certificates
            .filter(({ id }) => shown(`certificate:${id}`))
            .map(certificateText),
          publication: shown("publication") ? education.publication : null,
        }
      : null,
  };
}
