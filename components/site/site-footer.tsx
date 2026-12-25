import Link from "next/link";

import CopyEmail from "@/components/site/copy-email";
import LocalTime from "@/components/site/local-time";
import { profile } from "@/content/profile";
import { getSiteContent } from "@/lib/site-content";

const link = "inline-block py-1.5 underline-offset-8 hover:underline";
const label = "text-[#a9c8c6]";

export default async function SiteFooter() {
  const { projects } = await getSiteContent();
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-24 scroll-mt-0 bg-[#0a4750] text-[#eef6f5] sm:mt-32"
    >
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 text-5xl font-medium tracking-tight sm:text-7xl">
          <h2 id="contact-heading">Let&rsquo;s talk.</h2>
          <p lang="ar" dir="rtl" className="w-full tracking-normal sm:w-auto">
            لنتحدث.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
          <p className="max-w-[30rem] text-lg leading-relaxed text-[#c3dad8]">
            Tell me what you are building. Write in Arabic or English.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:justify-end">
            <a
              href={`mailto:${profile.email}`}
              className="text-xl underline decoration-saffron decoration-2 underline-offset-8 sm:text-2xl"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 border-t border-[#eef6f5]/20 pt-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          {projects.length > 0 && (
            <nav aria-label="Projects" className="sm:col-span-2 lg:col-span-1">
              <p className={label}>Projects</p>
              <ul className="mt-2 gap-x-8 sm:columns-2">
                {projects.map((project) => (
                  <li key={project.slug} className="break-inside-avoid">
                    <Link href={`/work/${project.slug}`} className={link}>
                      {project.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div>
            <p className={label}>More about me</p>
            <ul className="mt-2">
              <li>
                <a className={link} href={profile.cv} download="Zainelabdeen-Elgraeed-CV.pdf">
                  Download CV
                </a>
              </li>
              <li>
                <a className={link} href={profile.linkedin}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a className={link} href={profile.github}>
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className={label}>Where I am</p>
            <p className="mt-2 py-1.5">{profile.location}</p>
            <p className="py-1.5 tabular-nums">
              <LocalTime />
            </p>
          </div>
        </div>

        <div className={`mt-14 flex flex-wrap justify-between gap-4 text-[0.95rem] ${label}`}>
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className="underline-offset-8 hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
