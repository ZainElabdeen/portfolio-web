"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

import type { Screen } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectItemProps = {
  title: string;
  description: string;
  tags: readonly string[];
  image?: Screen;
  link?: string;
};

const ProjectItem = ({ title, description, tags, image, link }: ProjectItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      className="group mb-3 last:mb-0 sm:mb-8"
      ref={ref}
      style={{ scale, opacity }}
      suppressHydrationWarning
    >
      <section
        className={cn(
          "relative w-full max-w-3xl overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20",
          image && "sm:min-h-[20rem] sm:pr-8 sm:group-even:pl-8",
        )}
      >
        <div
          className={cn(
            "flex flex-col px-5 pb-7 pt-4 sm:px-10 sm:pt-10",
            image && "sm:min-h-[20rem] sm:max-w-[50%] sm:pr-2 sm:group-even:ml-[18rem]",
          )}
        >
          <h3 className="text-2xl font-semibold">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">{description}</p>
          <ul className="mt-4 flex flex-wrap gap-2 sm:mt-auto sm:pt-6">
            {tags.map((tag) => (
              <li
                className="rounded-full bg-black/70 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:text-white/80"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 640px) 452px, 1px"
            className="absolute -right-40 top-8 hidden w-113 rounded-t-lg shadow-2xl transition group-even:-left-40 group-even:right-[initial] group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.04] group-even:group-hover:translate-x-3 group-even:group-hover:translate-y-3 group-even:group-hover:rotate-2 sm:block"
          />
        )}
      </section>
    </motion.div>
  );
};

export default ProjectItem;
