"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthControls() {
  const { data: session, status } = useSession();

  // loading state (optional)
  if (status === "loading") {
    return <div className="text-xs font-medium text-neutral-400">Loading…</div>;
  }

  // logged out
  if (!session?.user) {
    return (
      <button
        onClick={() => signIn("google")}
        className="rounded-xl border border-neutral-700 bg-neutral-900/40 px-3 py-2 text-xs font-semibold text-neutral-100 hover:bg-neutral-900/70"
      >
        Sign in
      </button>
    );
  }

  const name = session.user.name ?? "Signed in";
  const email = session.user.email ?? "";
  const image = session.user.image ?? "";

  return (
    <div className="flex items-center gap-3">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={name}
          className="h-7 w-7 rounded-full border border-neutral-700"
        />
      ) : (
        <div className="h-7 w-7 rounded-full border border-neutral-700 bg-neutral-800" />
      )}

      <div className="hidden sm:block leading-tight">
        <div className="text-xs font-semibold text-neutral-100">{name}</div>
        {email && <div className="text-[11px] text-neutral-400">{email}</div>}
      </div>

      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="rounded-xl border border-neutral-700 bg-neutral-900/40 px-3 py-2 text-xs font-semibold text-neutral-100 hover:bg-neutral-900/70"
      >
        Sign out
      </button>
    </div>
  );
}