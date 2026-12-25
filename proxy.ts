import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  // Public pages stay out of the matcher so they keep working if Clerk is unavailable.
  matcher: ["/dashboard(.*)", "/(api|trpc)(.*)"],
};
