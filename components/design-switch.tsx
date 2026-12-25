import { Palette } from "lucide-react";
import Link from "next/link";

import { homePath, showDesignSwitch, type Design } from "@/lib/site";
import { cn } from "@/lib/utils";

const labels: Record<Design, string> = { v1: "Classic design", v2: "New design" };

export default function DesignSwitch({ to, className }: { to: Design; className?: string }) {
  if (!showDesignSwitch) return null;
  return (
    <Link
      href={homePath(to)}
      aria-label={`Switch to the ${labels[to].toLowerCase()}`}
      className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap", className)}
    >
      <Palette className="size-[1.1rem] shrink-0" aria-hidden />
      <span className="hidden md:inline">{labels[to]}</span>
    </Link>
  );
}
