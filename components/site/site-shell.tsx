import { Alexandria } from "next/font/google";

import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";

// One family drawn for both scripts, so Arabic and Latin text share weight and rhythm.
const alexandria = Alexandria({
  subsets: ["latin", "arabic"],
  variable: "--font-alexandria",
});

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${alexandria.variable} site min-h-screen bg-paper font-site font-normal text-ink`}
    >
      <a
        href="#main"
        className="sr-only z-50 bg-paper px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
