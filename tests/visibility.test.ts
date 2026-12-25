/// <reference types="vite/client" />
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { education, experience, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { contentGroups, contentKeys, visibleContent } from "@/lib/visibility";

const mocks = vi.hoisted(() => ({
  findMany: vi.fn(),
  upsert: vi.fn(),
  deleteMany: vi.fn(),
  updateTag: vi.fn(),
  after: vi.fn(),
}));
vi.mock("@/prisma/client", () => ({ default: { hiddenContent: mocks } }));
vi.mock("next/cache", () => ({ updateTag: mocks.updateTag, unstable_cache: (fn: unknown) => fn }));
vi.mock("next/server", () => ({ after: mocks.after }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ origin: "https://example.com" }) }));
vi.mock("@/lib/auth", () => ({ requireAdmin: async () => {} }));

beforeEach(() => {
  vi.resetModules();
  Object.values(mocks).forEach((mock) => mock.mockReset().mockResolvedValue([]));
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("what visitors see", () => {
  test("is everything when nothing is hidden", () => {
    const content = visibleContent([]);
    expect(content.projects).toEqual(projects);
    expect(content.experience).toEqual(experience);
    expect(content.skills).toEqual(skills);
    expect(content.about).toBe(true);
    expect(content.education?.certificates).toHaveLength(education.certificates.length);
    expect(content.education?.publication).toBe(education.publication);
  });

  test("every switch is unique and changes the page", () => {
    const all = contentGroups.flatMap(({ items }) => items);
    expect(contentKeys.size).toBe(all.length);
    const full = JSON.stringify(visibleContent([]));
    for (const { key } of all) expect(JSON.stringify(visibleContent([key])), key).not.toBe(full);
  });

  test("a hidden item goes and the others stay", () => {
    const { projects: shown } = visibleContent(["project:zed", "project:deleted-long-ago"]);
    expect(shown.map(({ slug }) => slug)).toEqual(projects.map(({ slug }) => slug).filter((slug) => slug !== "zed"));
  });

  test("a section switch hides all of its items", () => {
    expect(visibleContent(["section:projects"]).projects).toEqual([]);
    expect(visibleContent(["section:education"]).education).toBeNull();
  });
});

describe("when the database is down", () => {
  const load = async () => (await import("@/lib/site-content")).getSiteContent();
  beforeEach(() => {
    mocks.findMany.mockRejectedValue(new Error("offline"));
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  test("a build still works and shows everything", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    expect((await load()).projects).toEqual(projects);
  });

  test("the running site throws, so the last good page is kept", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PHASE", "");
    await expect(load()).rejects.toThrow("offline");
  });

  test("a database that never answers counts as down", async () => {
    vi.useFakeTimers();
    mocks.findMany.mockReturnValue(new Promise(() => {}));
    const { readHiddenKeys } = await import("@/lib/site-content");
    const result = expect(readHiddenKeys()).rejects.toThrow("did not answer");
    await vi.runAllTimersAsync();
    await result;
  });
});

describe("the dashboard switch", () => {
  const set = async (key: unknown, visible: unknown) =>
    (await import("@/actions/site.action")).setContentVisible(key as string, visible as boolean);

  test("saves, then refreshes the public pages", async () => {
    expect(await set("project:zed", false)).toEqual({ success: true });
    expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({ where: { key: "project:zed" } }));
    expect(await set("project:zed", true)).toEqual({ success: true });
    expect(mocks.deleteMany).toHaveBeenCalledWith({ where: { key: "project:zed" } });
    expect(mocks.updateTag).toHaveBeenCalledTimes(2);
    expect(mocks.after).toHaveBeenCalledTimes(2);
  });

  test.each([["project:unknown", false], [{ not: "" }, true], ["project:zed", "yes"]])(
    "refuses %s set to %s",
    async (key, visible) => {
      expect((await set(key, visible)).success).toBe(false);
      expect(mocks.upsert).not.toHaveBeenCalled();
      expect(mocks.deleteMany).not.toHaveBeenCalled();
    },
  );

  test("reports a failed save and leaves the public pages alone", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.upsert.mockRejectedValue(new Error("offline"));
    expect((await set("project:zed", false)).success).toBe(false);
    expect(mocks.updateTag).not.toHaveBeenCalled();
  });
});

test("public components get lists from the page, not from content files", () => {
  const sources = import.meta.glob<string>("../{components/{classic,site},app/(site)}/**/*.tsx", {
    eager: true, query: "?raw", import: "default",
  });
  // These two only name every address or role; what they show is filtered.
  const allowed = ["../app/(site)/work/[slug]/page.tsx", "../app/(site)/work/[slug]/opengraph-image.tsx", "../components/site/home.tsx"];
  expect(Object.keys(sources).length).toBeGreaterThan(20);
  for (const [file, source] of Object.entries(sources)) {
    if (allowed.includes(file)) continue;
    expect(source, file).not.toMatch(/import \{[^}]*\b(projects|experience|skills|education)\b[^}]*\} from "@\/content/);
  }
});
