"use client";

import Link from "next/link";
import * as React from "react";
import StatusPicker from "@/components/StatusPicker";
import type { Issue } from "@/lib/mockData";

export default function IssueDetailsClient({ issue }: { issue: Issue }) {
  const [status, setStatus] = React.useState<Issue["status"]>(issue.status);
  const changed = status !== issue.status;

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-50">
              {issue.key}: {issue.title}
            </h1>

            {changed && (
              <span className="rounded-full border border-amber-200/30 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-200">
                Updated (mock)
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <StatusPicker value={status} onChange={setStatus} />

            <p className="text-sm text-neutral-200">
              Priority:{" "}
              <span className="font-semibold text-neutral-50">
                {issue.priority}
              </span>{" "}
              <span className="text-neutral-500">•</span> Assignee:{" "}
              <span className="font-semibold text-neutral-50">
                {issue.assignee}
              </span>
            </p>
          </div>
        </div>

        <Link
          href={`/projects/${issue.projectId}`}
          className="rounded-xl border border-neutral-700 bg-neutral-900/50 px-3 py-2 text-sm font-medium text-neutral-100 hover:bg-neutral-900/70"
        >
          Back
        </Link>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-neutral-900">Description</h2>
        <p className="mt-2 text-sm text-neutral-800">
          {issue.description ?? "No description yet."}
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-neutral-900">Notes</h2>
        <p className="mt-2 text-sm text-neutral-700">
          This is a UI prototype, status changes aren’t saved to a database yet.
        </p>
      </div>
    </div>
  );
}