/// <reference types="vite/client" />
import { beforeEach, describe, expect, test, vi } from "vitest";

const { state, calls, counting } = vi.hoisted(() => {
  const state = { user: null as unknown, sessionReads: 0 };
  const calls: string[] = [];
  /** Stands in for a client: any method, at any depth, records that it was reached. */
  const counting = (path: string): unknown =>
    new Proxy(() => {}, {
      get: (_, key) =>
        key === "then" || typeof key === "symbol" ? undefined : counting(`${path}.${key}`),
      apply: () => {
        calls.push(path);
        return Promise.resolve([]);
      },
    });
  return { state, calls, counting };
});

vi.mock("@clerk/nextjs/server", () => ({
  currentUser: async () => {
    state.sessionReads += 1;
    return state.user;
  },
}));
vi.mock("@/prisma/client", () => ({ default: counting("prisma") }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => {
    throw new Error("A storage client was created without the admin");
  },
}));
vi.mock("ai", async (original) => ({
  ...(await original<typeof import("ai")>()),
  generateText: counting("ai.generateText"),
}));

type Module = Record<string, unknown>;

/** Routes anyone may call. Add one only on purpose. */
const PUBLIC_ROUTES: string[] = [];

const actions = import.meta.glob<Module>("../actions/*.ts", { eager: true });
const routes = import.meta.glob<Module>("../app/api/**/route.ts", { eager: true });
const pages = import.meta.glob<Module>("../app/dashboard/**/page.tsx", { eager: true });
const fixture = import.meta.glob<Module>("./fixtures/*.action.ts", { eager: true });

const sources = import.meta.glob<string>(
  "../{app,actions,components,hooks,lib,providers,content}/**/*.{ts,tsx,js,jsx,mjs}",
  { eager: true, query: "?raw", import: "default" },
);

/** Files that hold actions, routes or dashboard pages in a place the globs above do not cover. */
const misplaced = (files: Record<string, string>) =>
  Object.keys(files).filter((file) => {
    if (/^\s*["']use server["']/m.test(files[file]) && !/^\.\.\/actions\/[^/]+\.ts$/.test(file)) return true;
    if (/\/route\.\w+$/.test(file) && !/^\.\.\/app\/api\/.*route\.ts$/.test(file)) return true;
    return /^\.\.\/app\/dashboard\/(.*\/)?page\.\w+$/.test(file) && !file.endsWith("page.tsx");
  });

const METHODS = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];

const user = (emailAddress: string, status: string) => ({
  emailAddresses: [{ emailAddress, verification: { status } }],
});

const exportsOf = (modules: Record<string, Module>) =>
  Object.entries(modules).flatMap(([file, module]) =>
    Object.entries(module)
      .filter(([, value]) => typeof value === "function")
      .map(([name, value]) => ({ name: `${file} ${name}`, run: value as (...a: unknown[]) => unknown })),
  );

const id = "000000000000000000000000";
const pageProps = { params: Promise.resolve({ id }), searchParams: Promise.resolve({}) };

/** "refused" when the call checked the session and was sent away before it reached any data. */
async function outcome(run: () => unknown) {
  try {
    await run();
  } catch (error) {
    const digest = (error as { digest?: string }).digest ?? "";
    if (digest.startsWith("NEXT_REDIRECT") && calls.length === 0)
      return state.sessionReads > 0 ? "refused" : "redirected without checking the session";
    return `threw ${String(error)}`;
  }
  return `ran, reaching ${calls.join(", ") || "no data"}`;
}

const visitors = {
  "signed out": null,
  "signed in with another email": user("someone@example.com", "verified"),
  "using the admin email without verifying it": user("admin@example.com", "unverified"),
};

beforeEach(() => {
  calls.length = 0;
  state.sessionReads = 0;
  vi.stubEnv("ALLOWED_ADMIN_EMAIL", "admin@example.com");
});

test("the checks below cover real code", () => {
  expect(exportsOf(actions).length).toBeGreaterThan(20);
  expect(Object.keys(routes).length).toBeGreaterThan(0);
  expect(Object.keys(pages).length).toBeGreaterThan(8);
});

describe.each(Object.entries(visitors))("a visitor %s", (_, visitor) => {
  beforeEach(() => {
    state.user = visitor;
  });

  test.each(exportsOf(actions))("cannot use $name", async ({ run }) => {
    expect(await outcome(() => run(id, {}))).toBe("refused");
  });

  test.each(exportsOf(pages).filter(({ name }) => / (default|generateMetadata)$/.test(name)))(
    "cannot open $name",
    async ({ run }) => {
      expect(await outcome(() => run(pageProps))).toBe("refused");
    },
  );

  test.each(
    exportsOf(routes).filter(
      ({ name }) =>
        METHODS.includes(name.split(" ")[1]) && !PUBLIC_ROUTES.includes(name.split(" ")[0]),
    ),
  )("gets 403 from $name", async ({ run }) => {
    const request = new Request("http://localhost/", { method: "POST", body: "{}" });
    const response = (await run(request, { params: Promise.resolve({ id }) })) as Response;
    expect(response.status).toBe(403);
    expect(calls).toEqual([]);
  });
});

test("an action without a check is noticed", async () => {
  state.user = null;
  const { forgottenCheck } = fixture["./fixtures/unguarded.action.ts"];
  expect(await outcome(forgottenCheck as () => unknown)).toBe("ran, reaching prisma.skill.deleteMany");
});

test("a redirect for another reason does not count as a check", async () => {
  state.user = null;
  const { redirectsOnBadInput } = fixture["./fixtures/unguarded.action.ts"];
  expect(await outcome(redirectsOnBadInput as () => unknown)).toBe(
    "redirected without checking the session",
  );
});

describe("server code lives only where the tests above load it", () => {
  test("in this repository", () => {
    expect(misplaced(sources)).toEqual([]);
  });

  test.each([
    ["../app/dashboard/x/actions.ts", '"use server";\nexport const a = 1;'],
    ["../actions/admin/wipe.action.ts", "'use server'"],
    ["../components/form.tsx", 'async function save() {\n  "use server";\n}'],
    ["../app/export/route.ts", "export const GET = 1;"],
    ["../app/dashboard/export/route.ts", "export const GET = 1;"],
    ["../app/api/feed/route.tsx", "export const GET = 1;"],
    ["../app/dashboard/x/page.jsx", ""],
  ])("%s is reported", (file, source) => {
    expect(misplaced({ [file]: source })).toEqual([file]);
  });
});

describe("the admin check", () => {
  test("lets the verified admin in, whatever the letter case", async () => {
    state.user = user("Admin@Example.com", "verified");
    const { denyUnlessAdmin } = await import("@/lib/auth");
    expect(await denyUnlessAdmin()).toBeNull();
  });

  test("refuses everyone when no admin email is set", async () => {
    vi.stubEnv("ALLOWED_ADMIN_EMAIL", "");
    state.user = user("", "verified");
    const { denyUnlessAdmin } = await import("@/lib/auth");
    expect((await denyUnlessAdmin())?.status).toBe(403);
  });

  test("reads the session even then, so a build never freezes the dashboard as a redirect", async () => {
    vi.stubEnv("ALLOWED_ADMIN_EMAIL", "");
    const clerk = await import("@clerk/nextjs/server");
    const read = vi.spyOn(clerk, "currentUser");
    const { denyUnlessAdmin } = await import("@/lib/auth");
    await denyUnlessAdmin();
    expect(read).toHaveBeenCalled();
  });
});
