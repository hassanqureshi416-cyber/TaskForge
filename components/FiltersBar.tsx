"use client";

import * as React from "react";
import type { IssueStatus, Priority } from "@/lib/mockData";

export default function FiltersBar({
  query,
  setQuery,
  status,
  setStatus,
  priority,
  setPriority,
}: {
  query: string;
  setQuery: (v: string) => void;
  status: IssueStatus | "ALL";
  setStatus: (v: IssueStatus | "ALL") => void;
  priority: Priority | "ALL";
  setPriority: (v: Priority | "ALL") => void;
}) {
  const inputClass =
    "w-full rounded-xl border border-neutral-700 bg-neutral-900/70 px-4 py-3 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-neutral-500";

  const selectClass =
    "rounded-xl border border-neutral-700 bg-neutral-900/70 px-3 py-3 text-sm text-neutral-100 outline-none focus:ring-2 focus:ring-neutral-500";

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/50 p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex-1">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by key or title…"
            className={inputClass}
          />
        </div>

        <div className="flex gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as IssueStatus | "ALL")}
            className={selectClass}
          >
            <option value="ALL">All Status</option>
            <option value="BACKLOG">Backlog</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority | "ALL")}
            className={selectClass}
          >
            <option value="ALL">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>
    </div>
  );
}