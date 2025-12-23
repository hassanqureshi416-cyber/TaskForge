"use client";

import { useEffect, useMemo, useState } from "react";
import IssueCard from "@/components/IssueCard";
import FiltersBar from "@/components/FiltersBar";
import {
  issues as seedIssues,
  type Issue,
  type IssueStatus,
  type Priority,
} from "@/lib/mockData";
import { applyOverrides, setIssueOverride } from "@/lib/clientIssueStore";

const columns: { key: IssueStatus; title: string }[] = [
  { key: "BACKLOG", title: "Backlog" },
  { key: "IN_PROGRESS", title: "In Progress" },
  { key: "DONE", title: "Done" },
];

function nextStatusRight(s: IssueStatus): IssueStatus | null {
  if (s === "BACKLOG") return "IN_PROGRESS";
  if (s === "IN_PROGRESS") return "DONE";
  return null;
}
function nextStatusLeft(s: IssueStatus): IssueStatus | null {
  if (s === "DONE") return "IN_PROGRESS";
  if (s === "IN_PROGRESS") return "BACKLOG";
  return null;
}

export default function IssueBoard() {
  // Start with seed (SSR-safe), then hydrate with localStorage overrides on mount
  const [items, setItems] = useState<Issue[]>(() => applyOverrides(seedIssues));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<IssueStatus | "ALL">("ALL");
  const [priority, setPriority] = useState<Priority | "ALL">("ALL");

  useEffect(() => {
    const sync = () => setItems(applyOverrides(seedIssues));

  // initial sync (in case localStorage changed since first render)
  sync();

  // when you come back from /issues/[id]
  window.addEventListener("focus", sync);

  // if you switch tabs
  const onVis = () => {
    if (!document.hidden) sync();
  };
  document.addEventListener("visibilitychange", onVis);

  return () => {
    window.removeEventListener("focus", sync);
    document.removeEventListener("visibilitychange", onVis);
  };
}, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      const matchesQuery =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.key.toLowerCase().includes(q);
      const matchesStatus = status === "ALL" || i.status === status;
      const matchesPriority = priority === "ALL" || i.priority === priority;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [items, query, status, priority]);

  function move(issueId: string, dir: "left" | "right") {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== issueId) return i;
        const target =
          dir === "left" ? nextStatusLeft(i.status) : nextStatusRight(i.status);

        if (!target) return i;

        // persist the new status (mock)
        setIssueOverride(issueId, { status: target });

        return { ...i, status: target };
      })
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Move issues across the workflow. (Mock data for now)
        </p>
      </div>

      <FiltersBar
        query={query}
        setQuery={setQuery}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => {
          const colIssues = filtered.filter((i) => i.status === col.key);

          return (
            <section
              key={col.key}
              className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm text-neutral-900"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">{col.title}</h2>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium">
                  {colIssues.length}
                </span>
              </div>

              <div className="space-y-3">
                {colIssues.map((issue) => (
                  <IssueCard
                    key={issue.id}
                    issue={issue}
                    onMoveLeft={
                      nextStatusLeft(issue.status)
                        ? () => move(issue.id, "left")
                        : undefined
                    }
                    onMoveRight={
                      nextStatusRight(issue.status)
                        ? () => move(issue.id, "right")
                        : undefined
                    }
                  />
                ))}

                {colIssues.length === 0 && (
                  <div className="rounded-xl border border-dashed p-4 text-sm text-neutral-500">
                    No issues here.
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}