"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const inputCls =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const buttonCls =
  "w-full rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700";

type Stage = "email" | "sent" | "reset" | "done";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("email");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="mb-4 text-center text-lg font-semibold">Reset your password</h1>

        {stage === "email" && (
          <>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              className={inputCls}
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            <button
              className={`${buttonCls} mt-5`}
              onClick={() => {
                if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
                  setError("Enter a valid email address.");
                  return;
                }
                setError("");
                setStage("sent");
              }}
            >
              Send reset link
            </button>
          </>
        )}

        {stage === "sent" && (
          <div className="text-center">
            <p className="text-sm">
              Reset link sent to <span className="font-medium">{email}</span>.
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              In the real app you would open your inbox — in the demo, click below.
            </p>
            <button className={`${buttonCls} mt-5`} onClick={() => setStage("reset")}>
              Open reset link (demo)
            </button>
          </div>
        )}

        {stage === "reset" && (
          <>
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
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            <button
              className={`${buttonCls} mt-5`}
              onClick={() => {
                if (pw.length < 8) {
                  setError("Password must be at least 8 characters.");
                  return;
                }
                if (pw !== pw2) {
                  setError("Passwords don't match.");
                  return;
                }
                setError("");
                setStage("done");
              }}
            >
              Set new password
            </button>
          </>
        )}

        {stage === "done" && (
          <div className="text-center">
            <p className="text-sm">Your password has been reset.</p>
            <button className={`${buttonCls} mt-5`} onClick={() => router.push("/login/")}>
              Back to sign in
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
