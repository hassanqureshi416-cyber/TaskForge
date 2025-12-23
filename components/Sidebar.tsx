"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/projects", label: "Projects" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-neutral-800 md:bg-neutral-950">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold tracking-tight text-neutral-50">
            TaskForge
          </div>
          <span className="rounded-full bg-neutral-800 px-2 py-0.5 text-[11px] font-semibold text-neutral-200">
            MVP
          </span>
        </div>
        <p className="mt-1 text-xs text-neutral-400">Issue tracker prototype</p>
      </div>

      <nav className="px-3">
        <ul className="space-y-1">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "block rounded-xl px-3 py-2 text-sm font-medium transition",
                    active
                      ? "bg-neutral-800/60 text-neutral-50"
                      : "text-neutral-300 hover:bg-neutral-900 hover:text-neutral-50",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto p-4">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
          <div className="text-xs font-semibold text-neutral-100">MVP Mode</div>
          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
            Using mock data for now.
          </p>
        </div>
      </div>
    </aside>
  );
}