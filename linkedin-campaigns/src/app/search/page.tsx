"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StatusBadge } from "@/components/StatusBadge";
import { downloadLeadsCsv } from "@/lib/csv";
import { getLeads, getSearch } from "@/lib/data";
import { Lead, Search } from "@/lib/types";

function SearchDetail() {
  const id = useSearchParams().get("id") ?? "";
  const [search, setSearch] = useState<Search | null | undefined>(undefined);
  const [leads, setLeads] = useState<Lead[]>([]);

  // Poll while fetching so the page flips to results by itself — the demo
  // version of the real app's status refresh.
  useEffect(() => {
    const load = () => {
      const s = getSearch(id) ?? null;
      setSearch(s);
      setLeads(s?.status === "complete" ? getLeads(id) : []);
    };
    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, [id]);

  if (search === undefined) return null;

  if (search === null) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
        Search not found.{" "}
        <Link href="/dashboard/" className="text-sky-600 hover:underline">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/dashboard/" className="text-xs text-zinc-500 hover:underline">
            ← Search history
          </Link>
          <h1 className="mt-1 text-xl font-semibold">{search.name}</h1>
          <p className="mt-1 max-w-xl truncate font-mono text-xs text-zinc-500">
            {search.salesNavUrl}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={search.status} />
          {search.status === "complete" && (
            <button
              onClick={() => downloadLeadsCsv(leads, search.name)}
              className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            >
              Download CSV
            </button>
          )}
        </div>
      </div>

      {search.status === "fetching" && (
        <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-sky-600 dark:border-zinc-700 dark:border-t-sky-500" />
          <p className="mt-4 text-sm font-medium">Fetching leads from Sales Navigator…</p>
          <p className="mt-1 text-xs text-zinc-500">
            This usually takes a few minutes for large searches. You can leave this page —
            we&apos;ll keep working in the background. (Demo: ~20 seconds.)
          </p>
        </div>
      )}

      {search.status === "failed" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/50 dark:bg-red-950/30">
          <p className="text-sm font-medium text-red-800 dark:text-red-300">
            This search failed
          </p>
          <p className="mt-1 text-sm text-red-700 dark:text-red-400">{search.error}</p>
        </div>
      )}

      {search.status === "complete" && (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="border-b border-zinc-100 px-4 py-3 text-sm text-zinc-500 dark:border-zinc-800">
            {leads.length} leads · fetched{" "}
            {search.completedAt ? new Date(search.completedAt).toLocaleString() : ""}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 dark:bg-zinc-800/60">
                <tr>
                  {["Name", "Title", "Company", "Location", "Email", "Phone"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-2.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr
                    key={l.id}
                    className="border-t border-zinc-100 dark:border-zinc-800"
                  >
                    <td className="whitespace-nowrap px-4 py-2.5 font-medium">
                      <a
                        href={l.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-sky-600 hover:underline"
                      >
                        {l.fullName}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5">{l.title}</td>
                    <td className="whitespace-nowrap px-4 py-2.5">{l.company}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-zinc-500">
                      {l.location}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5">
                      <a href={`mailto:${l.email}`} className="hover:underline">
                        {l.email}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-zinc-500">
                      {l.phone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <AppShell>
      <Suspense>
        <SearchDetail />
      </Suspense>
    </AppShell>
  );
}
