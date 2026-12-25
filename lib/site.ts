export const siteUrl = "https://zainelabdeen.vercel.app";

export const designs = ["v1", "v2"] as const;
export type Design = (typeof designs)[number];

/** Settings are read on the server when pages are built. A typo stops the build instead of being ignored. */
export function oneOf<T extends string>(name: string, allowed: readonly T[], fallback: T): T {
  const value = process.env[name]?.trim() || fallback;
  const match = allowed.find((option) => option === value);
  if (!match) throw new Error(`${name} must be ${allowed.join(" or ")}, not "${value}"`);
  return match;
}

/** The design visitors get at `/`. */
export const defaultDesign = oneOf("DEFAULT_DESIGN", designs, "v1");

/** Whether visitors see the button that changes the design. */
export const showDesignSwitch = oneOf("SHOW_DESIGN_SWITCH", ["true", "false"], "true") === "true";

/** Both designs also keep their own address, so shared links survive a change of default. */
export const homePath = (design: Design) => (design === defaultDesign ? "/" : `/${design}`);
