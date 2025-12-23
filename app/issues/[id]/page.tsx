import Link from "next/link";
import { getIssueById } from "@/lib/mockData";
import IssueDetailsClient from "./IssueDetailsClient";

export default async function IssueDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const issue = getIssueById(id);

  if (!issue) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Issue not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          That issue ID doesn’t exist in mock data.
        </p>
        <Link
          href="/dashboard"
          className="mt-4 inline-block rounded-xl border px-3 py-2 text-sm font-medium hover:bg-neutral-50"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return <IssueDetailsClient issue={issue} />;
}
