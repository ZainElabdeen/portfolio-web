import type { Project } from "@/content/projects";

/** The system as layers, from what people touch at the top to data at the bottom. */
export default function SystemMap({ project }: { project: Project }) {
  return (
    <dl className="rounded-2xl bg-reed p-5 sm:p-7">
      {project.system.map((row, index) => (
        <div key={row.layer}>
          {index > 0 && <div aria-hidden className="ml-6 h-5 w-0.5 bg-petrol/50" />}
          <div className="rounded-lg bg-paper px-5 py-4">
            <dt className="text-sm text-quiet">{row.layer}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-medium">
              {row.parts.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
