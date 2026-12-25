"use client";

import { useEffect, useRef } from "react";

/** Closed by default. Opens itself when the address points at a role inside, such as /#musafer. */
export default function EarlierRoles({
  summary,
  children,
}: {
  summary: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const reveal = () => {
      const target = document.getElementById(location.hash.slice(1));
      const details = ref.current;
      if (!target || !details?.contains(target)) return;
      details.open = true;
      target.scrollIntoView();
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <details ref={ref} className="border-b border-line">
      <summary className="cursor-pointer py-6 font-medium text-petrol underline-offset-8 hover:underline">
        {summary}
      </summary>
      {children}
    </details>
  );
}
