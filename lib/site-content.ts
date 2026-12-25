import { unstable_cache } from "next/cache";
import { cache } from "react";

import { visibleContent } from "@/lib/visibility";
import prisma from "@/prisma/client";

export const VISIBILITY_TAG = "content-visibility";
const TIMEOUT_MS = 5_000;

/** Reads the database directly, for the dashboard. */
export async function readHiddenKeys(): Promise<string[]> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("The database did not answer in time")), TIMEOUT_MS);
  });
  try {
    const rows = await Promise.race([prisma.hiddenContent.findMany(), timeout]);
    return rows.map(({ key }) => key);
  } finally {
    clearTimeout(timer);
  }
}

const building = () => process.env.NEXT_PHASE === "phase-production-build";
let duringBuild: Promise<string[]> | undefined;

// Every page must call this itself: the call is what gives a page its tag and its hourly refresh.
// The refresh repairs pages that were built while the database was down.
const cachedHiddenKeys = unstable_cache(
  // A build asks the database once, not once per page.
  () => (building() ? (duringBuild ??= readHiddenKeys()) : readHiddenKeys()),
  ["hidden-content"],
  { tags: [VISIBILITY_TAG], revalidate: 3600 },
);

async function hiddenKeys(): Promise<string[]> {
  try {
    return await cachedHiddenKeys();
  } catch (error) {
    // On the running site a failure must throw: Next.js then keeps serving the last good page,
    // so an outage cannot bring hidden content back.
    if (!building() && process.env.NODE_ENV === "production") throw error;

    // A build has no last good page to keep, and it has to work without a database.
    const reason = error instanceof Error ? error.message.trim().split("\n").pop() : error;
    console.warn(`Showing all content, because the hidden list could not be read: ${reason}`);
    return [];
  }
}

/** What visitors may see now. Pages that use it stay static and are rebuilt when the owner changes it. */
export const getSiteContent = cache(async () => visibleContent(await hiddenKeys()));
