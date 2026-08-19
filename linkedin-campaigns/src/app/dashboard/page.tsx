"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatusBadge } from "@/components/StatusBadge";
import { getSearches } from "@/lib/data";
import { Search } from "@/lib/types";

export default function DashboardPage() {
  const [searches, setSearches] = useState<Search[] | null>(null);

  // Refresh while the user is on the page so "Fetching…" flips to "Complete"
  // live. Real build: same hook, reading our API instead of localStorage.
  useEffect(() => {
    const load = () => setSearches(getSearches());
    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Search history</h1>
          <p className="text-sm text-zinc-500">
            Every Sales Navigator export your team has run.
          </p>
        </div>
        <Link
          href="/searches/new/"
          className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
        >
          New search
        </Link>
      </div>

      {searches && searches.length === 0 && (
        <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
          No searches yet — create your first one.
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {(searches ?? []).map((s, i) => (
          <Link
            key={s.id}
            href={`/search/?id=${s.id}`}
            className={`flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60 ${
              i > 0 ? "border-t border-zinc-100 dark:border-zinc-800" : ""
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{s.name}</div>
              <div className="truncate text-xs text-zinc-500">
                {new Date(s.createdAt).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                })}{" "}
                · {s.createdBy}
              </div>
            </div>
            <div className="hidden text-sm text-zinc-500 sm:block">
              {s.status === "complete" ? `${s.resultCount} leads` : "—"}
            </div>
            <StatusBadge status={s.status} />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
