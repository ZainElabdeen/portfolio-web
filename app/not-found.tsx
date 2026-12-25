import type { Metadata } from "next";
import Link from "next/link";

import ClassicShell from "@/components/classic/shell";
import SiteShell from "@/components/site/site-shell";
import { defaultDesign } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

const shells = { v1: ClassicShell, v2: SiteShell };

export default function NotFound() {
  const Shell = shells[defaultDesign];
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-28">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Page not found</h1>
        <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-quiet">
          This address does not lead anywhere. It may have moved or been typed wrongly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block font-medium text-petrol underline underline-offset-8"
        >
          Go to the homepage
        </Link>
      </section>
    </Shell>
  );
}
