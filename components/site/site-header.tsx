import Link from "next/link";

import DesignSwitch from "@/components/design-switch";
import ThemeSwitch from "@/components/site/theme-switch";
import { profile } from "@/content/profile";
import { homePath } from "@/lib/site";
import { getSiteContent } from "@/lib/site-content";

const home = homePath("v2");

export default async function SiteHeader() {
  const { projects, experience } = await getSiteContent();
  const links = [
    { label: "Work", href: `${home}#work`, wideOnly: true, shown: projects.length > 0 },
    { label: "Experience", href: `${home}#experience`, wideOnly: true, shown: experience.length > 0 },
    { label: "Contact", href: `${home}#contact`, wideOnly: false, shown: true },
  ].filter(({ shown }) => shown);

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-x-4 px-5 py-3 sm:gap-x-8 sm:px-8 sm:py-5">
      <Link href={home} className="min-w-0 truncate py-2 font-medium">
        {profile.name}
      </Link>
      <nav aria-label="Main" className="flex shrink-0 items-center gap-3 sm:gap-7">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`py-2 text-[0.95rem] underline-offset-8 hover:underline ${link.wideOnly ? "hidden sm:block" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <DesignSwitch
          to="v1"
          className="h-10 min-w-10 rounded-full text-[0.95rem] hover:bg-reed md:px-3"
        />
        <ThemeSwitch />
      </nav>
    </header>
  );
}
