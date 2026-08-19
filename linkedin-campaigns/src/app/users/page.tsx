"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getUsers, inviteUser } from "@/lib/data";
import { AppUser } from "@/lib/types";

export default function UsersPage() {
  const [users, setUsers] = useState<AppUser[]>(() =>
    typeof window === "undefined" ? [] : getUsers(),
  );
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-xl font-semibold">Users</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Invite teammates by email — they&apos;ll receive a link to set up their account.
        </p>

        <div className="mt-6 flex gap-2">
          <input
            className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            type="email"
            placeholder="teammate@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            onClick={() => {
              if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
                setError("Enter a valid email address.");
                setNotice("");
                return;
              }
              const u = inviteUser(email.trim());
              setUsers(getUsers());
              setEmail("");
              setError("");
              setNotice(`Invite sent to ${u.email} (demo — no email actually sent).`);
            }}
          >
            Invite
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        {notice && <p className="mt-2 text-sm text-emerald-600">{notice}</p>}

        <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          {users.map((u, i) => (
            <div
              key={u.id}
              className={`flex items-center gap-4 px-4 py-3 ${
                i > 0 ? "border-t border-zinc-100 dark:border-zinc-800" : ""
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold uppercase text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {u.name.slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{u.name}</div>
                <div className="truncate text-xs text-zinc-500">{u.email}</div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  u.status === "active"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {u.status === "active" ? "Active" : "Invited"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
