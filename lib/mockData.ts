export type IssueStatus = "BACKLOG" | "IN_PROGRESS" | "DONE";
export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type Project = {
  id: string;
  name: string;
  key: string;
  description: string;
};

export type Issue = {
  id: string;
  key: string;
  title: string;
  description: string;
  projectId: string;
  status: IssueStatus;
  priority: Priority;
  assignee: string;
  createdAt: string;
};

export const projects: Project[] = [
  {
    id: "p1",
    name: "TaskForge",
    key: "TF",
    description: "Internal issue tracking for TaskForge MVP.",
  },
  {
    id: "p2",
    name: "Website Redesign",
    key: "WEB",
    description: "Landing page refresh + performance improvements.",
  },
];

export const issues: Issue[] = [
  {
    id: "i1",
    key: "TF-12",
    title: "Add issue status transitions",
    description: "Users should be able to move issues across workflow states.",
    projectId: "p1",
    status: "IN_PROGRESS",
    priority: "HIGH",
    assignee: "Ranya",
    createdAt: "2025-12-20",
  },
  {
    id: "i2",
    key: "TF-14",
    title: "Create project list page",
    description: "List all projects with key metadata and quick navigation.",
    projectId: "p1",
    status: "BACKLOG",
    priority: "MEDIUM",
    assignee: "Unassigned",
    createdAt: "2025-12-21",
  },
  {
    id: "i3",
    key: "WEB-3",
    title: "Optimize hero image loading",
    description: "Reduce LCP by switching to next/image and better sizing.",
    projectId: "p2",
    status: "DONE",
    priority: "LOW",
    assignee: "Sam",
    createdAt: "2025-12-18",
  },
];

export function getProjectById(id: string) {
  return projects.find((p) => p.id === id);
}

export function getIssuesByProject(projectId: string) {
  return issues.filter((i) => i.projectId === projectId);
}

export function getIssueById(id: string) {
  return issues.find((i) => i.id === id);
}

export function getAllIssues() {
  return issues;
}