import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { expect, test } from "vitest";
import { experience, profile } from "@/content/profile";
import { projects } from "@/content/projects";

const role = (name: string) => experience.find((r) => r.company.startsWith(name))!;
const nilefast = projects.find((p) => p.slug === "nilefast")!;

test("Musafer uses the wording the owner chose", () => {
  expect(role("Musafer").points).toContain(
    "Contributed to NestJS microservices that communicate through Kafka, gRPC and WebSockets, working with the backend team.",
  );
  expect(role("Musafer").points).toContain(
    "Architected and deployed an on-premise Kubernetes cluster with KubeSpray, and validated its resilience and scalability for production services in the Dev/Test environment.",
  );
});

test("NileFast makes no claim its code does not support", () => {
  const text = JSON.stringify(nilefast);
  expect(text).not.toMatch(/side by side/i);
  expect(text).not.toMatch(/web (app|version) is live/i);
  expect(nilefast.summary).toContain("more than 1,200 backend tests");
});

test("the Saftaja entry is unchanged", () => {
  // The anchor id is not public text, so it is left out of the pinned entry.
  const { id, ...text } = role("Saftaja");
  expect(id).toBe("saftaja");
  const hash = createHash("sha256").update(JSON.stringify(text)).digest("hex");
  expect(hash).toBe("b053dbe4bc1c3c4746d6b4ecf9a8f60fd338fc377baf9fb6199c3b6fa1ccf62c");
});

test("the first screen says what the owner does, where and with what visa", () => {
  expect(profile.headline).toBe(
    "Senior full-stack engineer and technical lead building fintech, marketplace and real-estate products, from backend to web and mobile.",
  );
  expect(profile.highlights).toEqual(["Abu Dhabi", "UAE Golden Visa", "8+ years of experience"]);
});

test("no public text says the owner is looking for a job", async () => {
  const footer = await readFile("components/site/site-footer.tsx", "utf8");
  const text = JSON.stringify([profile, experience, projects]) + footer;
  expect(text).not.toMatch(/looking for|seeking|open to work|available for|role you need to fill|every job asks|for a specific job/i);
});

test("every role has a stable anchor", () => {
  expect(experience.map((r) => r.id)).toEqual([
    "saftaja", "freelance", "sphere-it", "musafer", "nano", "gezira",
  ]);
});
