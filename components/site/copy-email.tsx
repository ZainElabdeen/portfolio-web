"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

type Status = "idle" | "copied" | "failed";

const labels: Record<Status, string> = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Copy failed, select the address instead",
};

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = status === "copied" ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-saffron px-5 py-3 font-medium text-[#0f2a2e] hover:bg-[#ffcb55]"
    >
      <Icon className="size-[1.1rem]" aria-hidden />
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
