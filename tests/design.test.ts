/// <reference types="vite/client" />
import { existsSync } from "node:fs";
import { afterEach, expect, test, vi } from "vitest";

import { links } from "@/components/classic/sections";
import { skills } from "@/content/profile";
import { defaultDesign, designs, homePath, oneOf } from "@/lib/site";
import { splitList } from "@/lib/split-list";

const publicCode = import.meta.glob<string>(
  ["../app/(site)/**/*.tsx", "../components/{classic,site}/**/*.{ts,tsx}", "../components/home.tsx", "../content/*.ts"],
  { eager: true, query: "?raw", import: "default" },
);

afterEach(() => vi.unstubAllEnvs());

test("v1 is the default, and the setting accepts only known values", () => {
  expect(oneOf("DEFAULT_DESIGN", designs, "v1")).toBe(defaultDesign);
  vi.stubEnv("DEFAULT_DESIGN", "");
  expect(oneOf("DEFAULT_DESIGN", designs, "v1")).toBe("v1");
  vi.stubEnv("DEFAULT_DESIGN", " v2 ");
  expect(oneOf("DEFAULT_DESIGN", designs, "v1")).toBe("v2");
  vi.stubEnv("DEFAULT_DESIGN", "v3");
  expect(() => oneOf("DEFAULT_DESIGN", designs, "v1")).toThrow('DEFAULT_DESIGN must be v1 or v2, not "v3"');
});

test("the default design is at / and the other keeps its own address", () => {
  expect(homePath(defaultDesign)).toBe("/");
  for (const design of designs.filter((d) => d !== defaultDesign)) {
    expect(homePath(design)).toBe(`/${design}`);
  }
});

test("no public page uses the database, storage or sign-in directly", () => {
  expect(Object.keys(publicCode).length).toBeGreaterThan(20);
  for (const [file, source] of Object.entries(publicCode)) {
    expect(source, file).not.toMatch(/from "(@\/(prisma|actions|lib\/(auth|supabase))|@clerk)|supabase\.co/);
  }
});

test("every image and file the public pages name is in public/", () => {
  const files = Object.values(publicCode).flatMap(
    (source) => source.match(/(?<=")\/[\w/-]+\.(?:png|jpe?g|webp|svg|pdf)(?=")/g) ?? [],
  );
  expect(files.length).toBeGreaterThan(7);
  expect(files.filter((file) => !existsSync(`public${file}`))).toEqual([]);
});

test("each classic menu item has a section to go to", () => {
  const source = Object.values(publicCode).join("\n");
  for (const { hash } of links) expect(source).toContain(`id="${hash.slice(1)}"`);
});

test("skills split into items without breaking brackets", () => {
  expect(splitList("REST, Python (Django, FastAPI), Go")).toEqual(["REST", "Python (Django, FastAPI)", "Go"]);
  for (const group of skills) expect(splitList(group.items).join(", ")).toBe(group.items);
});
