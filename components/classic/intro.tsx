"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { HiDownload, HiOutlineMail } from "react-icons/hi";

import { classicText } from "@/content/classic";
import { profile } from "@/content/profile";
import { useSectionInView } from "@/hooks/use-section-in-view";

const iconLink =
  "flex items-center gap-2 rounded-full bg-white p-4 text-gray-700 transition hover:scale-[1.15] hover:text-gray-950 focus:scale-[1.15] active:scale-105 dark:bg-white/10 dark:text-white/60 dark:hover:text-white";

const Intro = () => {
  const { ref } = useSectionInView("Home");

  return (
    <section
      className="mb-28 max-w-[48rem] scroll-mt-[100rem] text-center sm:mb-0"
      ref={ref}
      id="home"
    >
      <motion.div
        className="flex items-center justify-center"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "tween", duration: 0.2 }}
      >
        <Image
          src={profile.photo}
          alt={profile.name}
          width={200}
          height={200}
          priority
          className="h-24 w-24 rounded-full border-[0.35rem] border-white object-cover shadow-xl"
        />
      </motion.div>

      <motion.div
        className="mb-10 mt-4 px-4"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1
          className="text-2xl font-bold leading-normal underline-offset-4 sm:text-3xl sm:leading-normal"
          dangerouslySetInnerHTML={{ __html: classicText.intro }}
        />
      </motion.div>

      <motion.div
        className="flex flex-col items-center justify-center gap-3 px-4 text-lg font-medium sm:flex-row sm:gap-2"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <a
          className="group flex items-center gap-2 rounded-full bg-white px-7 py-3 transition hover:scale-110 focus:scale-110 active:scale-105 dark:bg-white/10"
          href={profile.cv}
          download="Zainelabdeen-Elgraeed-CV.pdf"
        >
          Download CV
          <HiDownload className="opacity-60 transition group-hover:translate-y-1" aria-hidden />
        </a>
        <div className="flex items-center gap-2">
          <a className={iconLink} href={`mailto:${profile.email}`} aria-label="Email me">
            <HiOutlineMail aria-hidden />
          </a>
          <a
            className={iconLink}
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin aria-hidden />
          </a>
          <a
            className={`${iconLink} text-[1.35rem]`}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithubSquare aria-hidden />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Intro;
