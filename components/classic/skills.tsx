"use client";

import { motion } from "framer-motion";

import SectionHeading from "@/components/classic/section-heading";
import { useSectionInView } from "@/hooks/use-section-in-view";
import { splitList } from "@/lib/split-list";
import type { SiteContent } from "@/lib/visibility";

const fadeInAnimationVariants = {
  initial: { opacity: 0, y: 100 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * index },
  }),
};

const Skills = ({ skills }: Pick<SiteContent, "skills">) => {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[52rem] scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading>My skills</SectionHeading>
      <div className="space-y-8">
        {skills.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 font-medium text-gray-600 dark:text-white/60">{group.name}</h3>
            <ul className="flex flex-wrap justify-center gap-2 text-gray-800">
              {splitList(group.items).map((skill, index) => (
                <motion.li
                  className="rounded-xl bg-white px-4 py-2 dark:bg-white/10 dark:text-white/80"
                  key={skill}
                  variants={fadeInAnimationVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  custom={index}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
