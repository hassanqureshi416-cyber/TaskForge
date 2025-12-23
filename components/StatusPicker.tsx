"use client";

import * as React from "react";
import type { IssueStatus } from "@/lib/mockData";

export default function StatusPicker({
  value,
  onChange,
}: {
  value: IssueStatus;
  onChange: (v: IssueStatus) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2">
      <span className="text-sm text-neutral-300">Status</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value as IssueStatus)}
        className="h-9 rounded-xl border border-neutral-700 bg-neutral-900/60 px-3 text-sm font-medium text-neutral-100 shadow-sm outline-none ring-0 transition focus:border-neutral-500 focus:bg-neutral-900/70"
      >
        <option className="bg-neutral-900 text-neutral-100" value="BACKLOG">
          BACKLOG
        </option>
        <option className="bg-neutral-900 text-neutral-100" value="IN_PROGRESS">
          IN_PROGRESS
        </option>
        <option className="bg-neutral-900 text-neutral-100" value="DONE">
          DONE
        </option>
      </select>
    </label>
  );
}