import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { GET } from "@/app/api/keep-alive/route";

const { count } = vi.hoisted(() => ({ count: vi.fn() }));
vi.mock("@/prisma/client", () => ({ default: { profile: { count } } }));

const call = (authorization?: string) =>
  GET(new Request("http://localhost/api/keep-alive", { headers: authorization ? { authorization } : {} }));

beforeEach(() => {
  count.mockReset().mockResolvedValue(1);
  vi.stubEnv("CRON_SECRET", "test-secret");
});
afterEach(() => vi.unstubAllEnvs());

test("the schedule's secret reaches the database", async () => {
  expect((await call("Bearer test-secret")).status).toBe(200);
  expect(count).toHaveBeenCalledOnce();
});

test.each([undefined, "Bearer wrong", "Bearer undefined", "Bearer "])(
  "%s is refused before the database, with or without a secret set",
  async (authorization) => {
    expect((await call(authorization)).status).toBe(403);
    vi.stubEnv("CRON_SECRET", "");
    expect((await call(authorization)).status).toBe(403);
    expect(count).not.toHaveBeenCalled();
  },
);

test("an unreachable database is reported as a failure", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  count.mockRejectedValue(new Error("offline"));
  expect((await call("Bearer test-secret")).status).toBe(503);
});
