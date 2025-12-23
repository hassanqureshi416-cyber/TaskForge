"use client";

import type { Issue, IssueStatus } from "@/lib/mockData";

const KEY = "taskforge.issueOverrides.v1";

type Overrides = Record<
  string,
  Partial<Pick<Issue, "status" | "priority" | "assignee">>
>;

export function loadOverrides(): Overrides {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Overrides) : {};
  } catch {
    return {};
  }
}

export function saveOverrides(overrides: Overrides) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function setIssueOverride(
  issueId: string,
  patch: Partial<Pick<Issue, "status" | "priority" | "assignee">>
) {
  const current = loadOverrides();
  current[issueId] = { ...(current[issueId] ?? {}), ...patch };
  saveOverrides(current);
}

export function applyOverrides(issues: Issue[]): Issue[] {
  const overrides = loadOverrides();
  return issues.map((i) => {
    const patch = overrides[i.id];
    return patch ? { ...i, ...patch } : i;
  });
}