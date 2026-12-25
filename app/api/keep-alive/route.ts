import prisma from "@/prisma/client";

/**
 * Called once a day by the schedule in vercel.json. A free Atlas cluster is paused after
 * 60 days without use, and this query counts as use. Vercel sends CRON_SECRET with the call.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    await prisma.profile.count();
    return Response.json({ database: "reachable" });
  } catch (error) {
    console.error("Database keep-alive failed:", error);
    return Response.json({ database: "unreachable" }, { status: 503 });
  }
}
