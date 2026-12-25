import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

import type { SectionName } from "@/components/classic/sections";
import { useActiveSection } from "@/providers/active-section-provider";

/** Marks a section active while it crosses the middle of the screen, however tall it is. */
export function useSectionInView(sectionName: SectionName) {
  const { ref, inView } = useInView({ rootMargin: "-45% 0px -45% 0px" });
  const { setActiveSection, timeOfLastClick } = useActiveSection();

  useEffect(() => {
    if (inView && Date.now() - timeOfLastClick > 1000) {
      setActiveSection(sectionName);
    }
  }, [inView, setActiveSection, timeOfLastClick, sectionName]);

  return { ref };
}
