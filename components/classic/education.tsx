"use client";

import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";

import SectionHeading from "@/components/classic/section-heading";
import { useSectionInView } from "@/hooks/use-section-in-view";
import type { Education as EducationContent } from "@/lib/visibility";

const card =
  "h-full rounded-xl border border-slate-200 bg-white/50 p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-slate-700 dark:bg-gray-800/50";
const icon =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-gradient-to-br from-primary/20 to-primary/5";
const quiet = "text-gray-600 dark:text-gray-300";

const Education = ({ education }: { education: EducationContent }) => {
  const { ref } = useSectionInView("Education");

  return (
    <section
      id="education"
      ref={ref}
      className="mx-auto mb-28 max-w-4xl scroll-mt-28 sm:mb-40"
    >
      <SectionHeading>My education</SectionHeading>

      <motion.div
        className="grid gap-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className={card}>
          <div className="flex items-start gap-4">
            <div className={icon}>
              <GraduationCap className="h-6 w-6 text-primary" aria-hidden />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-tight">{education.degree}</h3>
              <p className={`mt-1 flex items-center gap-1 ${quiet}`}>
                <MapPin className="h-3 w-3" aria-hidden />
                {education.school}
              </p>
              <p className={`mt-2 flex items-center gap-1 text-sm ${quiet}`}>
                <Calendar className="h-3 w-3" aria-hidden />
                {education.years}
              </p>
              {education.publication && (
                <p className={`mt-3 text-sm leading-relaxed ${quiet}`}>
                  Published paper: {education.publication}
                </p>
              )}
            </div>
          </div>
        </div>

        {education.certificates.length > 0 && (
          <div className={card}>
            <div className="flex items-start gap-4">
              <div className={icon}>
                <Award className="h-6 w-6 text-primary" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-tight">Certificates</h3>
                <ul className={`mt-2 grid gap-x-8 gap-y-1.5 text-sm leading-relaxed sm:grid-cols-2 ${quiet}`}>
                  {education.certificates.map((certificate) => (
                    <li key={certificate}>{certificate}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Education;
