"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getSession } from "@/lib/auth";
import { createSearch } from "@/lib/data";

const inputCls =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

export default function NewSearchPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <h1 className="text-xl font-semibold">New search</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Paste a Sales Navigator search URL. We&apos;ll fetch every matching lead with
          enriched contact details — no manual exporting.
        </p>

        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <label className="mb-1 block text-sm font-medium">Search name</label>
          <input
            className={inputCls}
            placeholder="e.g. SaaS founders — EU, 11-50 employees"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="mb-1 mt-5 block text-sm font-medium">
            Sales Navigator search URL
          </label>
          <textarea
            className={`${inputCls} min-h-24 font-mono text-xs`}
            placeholder="https://www.linkedin.com/sales/search/people?query=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <p className="mt-2 text-xs text-zinc-500">
            Run your search in Sales Navigator, then copy the full URL from the address bar.
          </p>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            className="mt-6 w-full rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            onClick={() => {
              if (name.trim().length < 3) {
                setError("Give the search a name (at least 3 characters).");
                return;
              }
              if (!url.trim().startsWith("https://www.linkedin.com/sales/")) {
                setError(
                  "That doesn't look like a Sales Navigator URL — it should start with https://www.linkedin.com/sales/",
                );
                return;
              }
              const s = createSearch(
                name.trim(),
                url.trim(),
                getSession()?.email ?? "unknown",
              );
              router.push(`/search/?id=${s.id}`);
            }}
          >
            Start fetching leads
          </button>
        </div>
      </div>
    </AppShell>
  );
}
