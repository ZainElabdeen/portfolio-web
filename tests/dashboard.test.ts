import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, expect, test, vi } from "vitest";

import DashboardPage from "@/app/dashboard/page";
import ResumeEditor from "@/app/dashboard/resumes/[id]/resume-editor";

type ButtonProps = { onClick?: () => void; children?: ReactNode };

const { buttons, updateResume, count } = vi.hoisted(() => ({
  buttons: [] as ButtonProps[],
  updateResume: vi.fn<(id: string, data: { content: unknown }) => Promise<{ success: true }>>(async () => ({ success: true })),
  count: (value: number) => ({ count: async () => value }),
}));

// The tests render without a browser, where React does not run transitions.
vi.mock("react", async (original) => ({
  ...(await original<typeof import("react")>()),
  useTransition: () => [false, (run: () => void) => run()],
}));
vi.mock("@/components/ui/button", () => ({
  Button: (props: ButtonProps) => {
    buttons.push(props);
    return createElement("button", null, props.children);
  },
}));
vi.mock("@/actions/resume.action", () => ({ updateResume }));
vi.mock("@/lib/auth", () => ({ requireAdmin: async () => {} }));
vi.mock("@/prisma/client", () => ({
  default: { project: count(11), experience: count(22), skill: count(33), resume: count(44) },
}));

beforeEach(() => {
  buttons.length = 0;
  updateResume.mockClear();
});

const profile = { fullName: "Test Person", email: "test@example.com", experiences: [], educations: [], skills: [] };

function saveResume(content: unknown) {
  const resume = {
    id: "1",
    title: "Test resume",
    layout: "modern",
    themeColor: "#000000",
    experienceIds: [],
    educationIds: [],
    skillIds: [],
    content,
  };
  renderToStaticMarkup(createElement(ResumeEditor, { resume, profile }));
  const save = buttons.find(({ children }) => renderToStaticMarkup(createElement("i", null, children)).includes("Save"));
  save!.onClick!();
  return updateResume.mock.calls[0][1].content;
}

test("saving a resume keeps its AI evaluation", () => {
  const aiEvaluation = { evaluation: { matchPercentage: 80 } };
  expect(saveResume({ summary: "Old text", aiEvaluation })).toMatchObject({ summary: "Old text", aiEvaluation });
});

test("a resume without saved content can be saved", () => {
  expect(saveResume(null)).not.toHaveProperty("aiEvaluation");
});

test("the dashboard shows the number of saved resumes", async () => {
  const html = renderToStaticMarkup(await DashboardPage());
  for (const total of [11, 22, 33, 44]) expect(html).toContain(`>${total}<`);
});
