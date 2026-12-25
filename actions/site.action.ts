"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { after } from "next/server";

import { projects } from "@/content/projects";
import { requireAdmin } from "@/lib/auth";
import { designs } from "@/lib/site";
import { VISIBILITY_TAG } from "@/lib/site-content";
import { contentKeys } from "@/lib/visibility";
import prisma from "@/prisma/client";

const publicPaths = [
  "/",
  ...designs.map((design) => `/${design}`),
  ...projects.map(({ slug }) => `/work/${slug}`),
  "/sitemap.xml",
];

export async function setContentVisible(
  key: string,
  visible: boolean,
): Promise<{ success: true } | { success: false; error: string }> {
  await requireAdmin();

  if (!contentKeys.has(key) || typeof visible !== "boolean") {
    return { success: false, error: "This item is not part of the site." };
  }

  try {
    if (visible) await prisma.hiddenContent.deleteMany({ where: { key } });
    else await prisma.hiddenContent.upsert({ where: { key }, create: { key }, update: {} });
  } catch (error) {
    console.error("Failed to save content visibility:", error);
    return { success: false, error: "Not saved. The database could not be reached." };
  }

  updateTag(VISIBILITY_TAG);

  // Rebuild every public page now, while the database is known to answer, so no visitor waits for it.
  const origin = (await headers()).get("origin");
  if (origin) {
    after(() => Promise.allSettled(publicPaths.map((path) => fetch(new URL(path, origin), { cache: "no-store" }))));
  }
  return { success: true };
}
