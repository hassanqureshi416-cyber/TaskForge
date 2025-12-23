import Link from "next/link";
import { projects } from "@/lib/mockData";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Projects
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Select a project to view its issues.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.id}
            href={`/projects/${p.id}`}
            className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:bg-neutral-50 text-neutral-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-semibold leading-tight text-neutral-900">
                  {p.name}
                </div>
                <div className="mt-1 text-sm text-neutral-600">
                  {p.description}
                </div>
              </div>

              <span className="shrink-0 rounded-full border border-neutral-200 bg-neutral-50 px-2 py-1 text-xs font-semibold text-neutral-700">
                {p.key}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}