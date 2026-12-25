"use client";

import { motion } from "framer-motion";

import SectionHeading from "@/components/classic/section-heading";
import { classicText } from "@/content/classic";
import { useSectionInView } from "@/hooks/use-section-in-view";

const About = () => {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      className="mb-28 max-w-[48rem] scroll-mt-28 text-center leading-8 sm:mb-40"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
      ref={ref}
    >
      <SectionHeading>About me</SectionHeading>
      <div className="space-y-3 text-lg text-gray-700 sm:text-xl sm:leading-relaxed dark:text-white/80 [&_strong]:font-semibold [&_strong]:text-gray-900 dark:[&_strong]:text-white">
        {classicText.about.map((paragraph) => (
          <p key={paragraph} dangerouslySetInnerHTML={{ __html: paragraph }} />
        ))}
      </div>
    </motion.section>
  );
};

export default About;
