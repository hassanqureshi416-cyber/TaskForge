import type { Issue } from "@/lib/mockData";

const KEY = "taskforge.issueOverrides.v1";

type IssueOverride = Partial<Pick<Issue, "status" | "priority" | "assignee">>;
type OverridesMap = Record<string, IssueOverride>;

function safeParse(json: string | null): OverridesMap {
  if (!json) return {};
  try {
    return JSON.parse(json) as OverridesMap;
  } catch {
    return {};
  }
}

export function readOverrides(): OverridesMap {
  if (typeof window === "undefined") return {};
  return safeParse(window.localStorage.getItem(KEY));
}

export function writeOverrides(next: OverridesMap) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(next));
}

export function upsertIssueOverride(issueId: string, patch: IssueOverride) {
  const current = readOverrides();
  const next: OverridesMap = {
    ...current,
    [issueId]: { ...(current[issueId] ?? {}), ...patch },
  };
  writeOverrides(next);
}

export function applyOverrides(issues: Issue[]): Issue[] {
  const overrides = readOverrides();
  return issues.map((i) => ({ ...i, ...(overrides[i.id] ?? {}) }));
}

export function getIssueOverride(issueId: string): IssueOverride | null {
  const overrides = readOverrides();
  return overrides[issueId] ?? null;
}