"use client";

import Link from "next/link";
import type { Issue } from "@/lib/mockData";

const priorityBadge: Record<Issue["priority"], string> = {
  LOW: "bg-emerald-50 text-emerald-700 border-emerald-200",
  MEDIUM: "bg-amber-50 text-amber-700 border-amber-200",
  HIGH: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function IssueCard({
  issue,
  onMoveLeft,
  onMoveRight,
}: {
  issue: Issue;
  onMoveLeft?: () => void;
  onMoveRight?: () => void;
}) {
  return (
    <div className="rounded-xl border bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <Link href={`/issues/${issue.id}`} className="font-medium hover:underline">
          {issue.key}: {issue.title}
        </Link>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${priorityBadge[issue.priority]}`}
        >
          {issue.priority}
        </span>
      </div>

      <div className="mt-2 text-xs text-neutral-600">
        Assignee: <span className="font-medium">{issue.assignee}</span>
      </div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={onMoveLeft}
          disabled={!onMoveLeft}
          className="rounded-lg border px-2 py-1 text-xs font-medium hover:bg-neutral-50 disabled:opacity-40"
        >
          ←
        </button>
        <button
          onClick={onMoveRight}
          disabled={!onMoveRight}
          className="rounded-lg border px-2 py-1 text-xs font-medium hover:bg-neutral-50 disabled:opacity-40"
        >
          →
        </button>
      </div>
    </div>
  );
}