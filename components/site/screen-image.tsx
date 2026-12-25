import Image from "next/image";

import type { Screen } from "@/content/projects";

export default function ScreenImage({
  screen,
  priority,
}: {
  screen: Screen;
  priority?: boolean;
}) {
  const wide = screen.width > screen.height;

  return (
    <figure className={`${wide ? "col-span-full" : ""} ${priority ? "mt-12" : ""}`}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={wide ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 350px, 50vw"}
        priority={priority}
        className="w-full rounded-lg border border-line"
      />
      {screen.caption && (
        <figcaption className="mt-3 leading-relaxed text-quiet">{screen.caption}</figcaption>
      )}
    </figure>
  );
}
