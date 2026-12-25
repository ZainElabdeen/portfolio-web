/** Navigation of the classic design. Each hash is the id of a section on the page. */
export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Education", hash: "#education" },
] as const;

export type SectionName = (typeof links)[number]["name"];
