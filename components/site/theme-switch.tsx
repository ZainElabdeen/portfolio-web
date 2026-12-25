"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/providers/theme-provider";

export default function ThemeSwitch() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-reed"
    >
      <Moon className="size-[1.1rem] dark:hidden" aria-hidden />
      <Sun className="hidden size-[1.1rem] dark:block" aria-hidden />
    </button>
  );
}
