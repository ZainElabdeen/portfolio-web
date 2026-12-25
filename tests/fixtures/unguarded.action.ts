import { redirect } from "next/navigation";

import prisma from "@/prisma/client";

/** Writes with no admin check. The access test must notice it. */
export const forgottenCheck = async () => prisma.skill.deleteMany();

/** Redirects, but never asks who is calling. */
export const redirectsOnBadInput = async () => redirect("/dashboard");
