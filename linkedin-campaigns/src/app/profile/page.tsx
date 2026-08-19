"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getSession } from "@/lib/auth";
import { resetDemoData } from "@/lib/data";

const inputCls =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

export default function ProfilePage() {
  const [email] = useState(() => getSession()?.email ?? "");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <h1 className="text-xl font-semibold">Profile</h1>

        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input className={`${inputCls} opacity-60`} value={email} disabled />
          <p className="mt-2 text-xs text-zinc-500">
            Your sign-in email. Contact an admin to change it.
          </p>

          <hr className="my-6 border-zinc-100 dark:border-zinc-800" />

          <h2 className="mb-3 text-sm font-semibold">Change password</h2>
          <label className="mb-1 block text-sm font-medium">New password</label>
          <input
            className={inputCls}
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
          <label className="mb-1 mt-4 block text-sm font-medium">Confirm new password</label>
          <input
            className={inputCls}
            type="password"
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
          />
          {msg && (
            <p
              className={`mt-3 text-sm ${msg.kind === "ok" ? "text-emerald-600" : "text-red-600"}`}
            >
              {msg.text}
            </p>
          )}
          <button
            className="mt-5 rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            onClick={() => {
              if (pw.length < 8) {
                setMsg({ kind: "err", text: "Password must be at least 8 characters." });
                return;
              }
              if (pw !== pw2) {
                setMsg({ kind: "err", text: "Passwords don't match." });
                return;
              }
              setPw("");
              setPw2("");
              setMsg({ kind: "ok", text: "Password updated (demo — nothing stored)." });
            }}
          >
            Update password
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">Demo data</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Reset the walkthrough back to its initial state (removes searches and invites
            you created).
          </p>
          <button
            className="mt-4 rounded-md border border-zinc-300 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            onClick={() => {
              resetDemoData();
              setMsg(null);
              window.location.reload();
            }}
          >
            Reset demo data
          </button>
        </div>
      </div>
    </AppShell>
  );
}
