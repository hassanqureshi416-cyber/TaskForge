import Link from "next/link";
import { getProjectById, getIssuesByProject } from "@/lib/mockData";

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm text-neutral-900">
        <h1 className="text-xl font-semibold">Project not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          That project ID doesn’t exist in mock data.
        </p>
        <Link
          href="/projects"
          className="mt-4 inline-block rounded-xl border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-50"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  const issues = getIssuesByProject(project.id);

  return (
    <div className="space-y-6">
      {/* Header on dark background */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            {project.name}{" "}
            <span className="ml-2 align-middle rounded-full border border-neutral-700 bg-neutral-900/40 px-2 py-1 text-xs font-semibold text-neutral-100">
              {project.key}
            </span>
          </h1>
          <p className="mt-1 text-sm text-neutral-400">{project.description}</p>
        </div>

        <Link
          href="/projects"
          className="rounded-xl border border-neutral-700 bg-neutral-900/30 px-3 py-2 text-sm font-medium text-neutral-100 hover:bg-neutral-900/50"
        >
          Back
        </Link>
      </div>

      {/* White card: force dark text */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm text-neutral-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-neutral-900">Issues</h2>
          <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700">
            {issues.length}
          </span>
        </div>

        <div className="space-y-2">
          {issues.map((i) => (
            <Link
              key={i.id}
              href={`/issues/${i.id}`}
              className="flex items-center justify-between rounded-xl border border-neutral-200 p-3 text-neutral-900 hover:bg-neutral-50"
            >
              <div>
                <div className="text-sm font-semibold text-neutral-900">
                  {i.key}: {i.title}
                </div>
                <div className="mt-1 text-xs text-neutral-600">
                  Status: <span className="font-medium">{i.status}</span> •
                  Priority: <span className="font-medium">{i.priority}</span> •
                  Assignee: <span className="font-medium">{i.assignee}</span>
                </div>
              </div>
              <span className="text-xs font-medium text-neutral-600">
                Open →
              </span>
            </Link>
          ))}

          {issues.length === 0 && (
            <div className="rounded-xl border border-dashed border-neutral-300 p-4 text-sm text-neutral-600">
              No issues for this project yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}