"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaCode } from "react-icons/fa";

import SectionHeading from "@/components/classic/section-heading";
import { useSectionInView } from "@/hooks/use-section-in-view";
import type { SiteContent } from "@/lib/visibility";

const fadeInAnimationVariants = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: 1, y: 0 },
};

/** Company logos by role id. A role without one gets a plain icon. */
const logos: Record<string, string> = {
  saftaja: "/logos/saftaja.png",
  "sphere-it": "/logos/sphere-it.jpeg",
  musafer: "/logos/musafer.jpeg",
  nano: "/logos/nano.jpeg",
  gezira: "/logos/gezira.jpeg",
};

const Experience = ({ experience }: Pick<SiteContent, "experience">) => {
  const { ref } = useSectionInView("Experience");

  return (
    <section
      id="experience"
      ref={ref}
      className="mb-28 max-w-6xl scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>My experience</SectionHeading>

      <ol className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent md:before:mx-auto md:before:translate-x-0">
        {experience.map((role) => {
          const dates = `${role.start} - ${role.end}`;
          return (
            <motion.li
              key={role.id}
              className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse"
              variants={fadeInAnimationVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-white shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 dark:bg-gray-700">
                {logos[role.id] ? (
                  <Image
                    src={logos[role.id]}
                    alt={`${role.company} logo`}
                    width={40}
                    height={40}
                    className="h-full w-full bg-white object-contain"
                  />
                ) : (
                  <FaCode className="text-xl" aria-hidden />
                )}
              </div>

              <div className="flex w-[calc(100%-4rem)] flex-col rounded border border-slate-200 p-4 shadow md:w-[calc(50%-2.5rem)] dark:border-slate-700 dark:bg-gray-800/50">
                <div className="mb-1 flex items-start justify-between space-x-2">
                  <div>
                    <h3 className="font-semibold">{role.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {role.company} · {role.place}
                    </p>
                  </div>
                  {role.end === "Present" && (
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
                      Current
                    </span>
                  )}
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-3 block text-xs font-medium text-gray-600 md:hidden dark:text-gray-300">
                  {dates}
                </p>
              </div>

              <p className="order-1 hidden px-8 text-sm font-semibold text-gray-600 md:block dark:text-gray-300">
                {dates}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
};

export default Experience;
