import { cache } from "react";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

/**
 * True only for the verified admin email. Denies everyone when
 * ALLOWED_ADMIN_EMAIL is missing, so a forgotten variable cannot open the dashboard.
 */
export const isAdmin = cache(async (): Promise<boolean> => {
  // Read the session first. It marks the page as dynamic, so a build that lacks the
  // variable cannot save the dashboard as a permanent redirect.
  const user = await currentUser();
  const allowed = process.env.ALLOWED_ADMIN_EMAIL?.trim().toLowerCase();
  if (!allowed) return false;

  return (
    user?.emailAddresses.some(
      (email) =>
        email.emailAddress.toLowerCase() === allowed &&
        email.verification?.status === "verified",
    ) ?? false
  );
});

/** For server actions and dashboard pages. Server actions are public endpoints, so each one must call this. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/");
}

/** For route handlers: returns a 403 response to send back, or null when the caller is the admin. */
export async function denyUnlessAdmin(): Promise<NextResponse | null> {
  if (await isAdmin()) return null;
  return NextResponse.json({ error: "Not authorized" }, { status: 403 });
}
