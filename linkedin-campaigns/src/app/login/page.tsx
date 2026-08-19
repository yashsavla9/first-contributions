"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "@/lib/auth";

type Tab = "password" | "magic" | "otp";
type Stage = "form" | "magic-sent" | "otp-sent";

const inputCls =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const buttonCls =
  "w-full rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("password");
  const [stage, setStage] = useState<Stage>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const finish = () => {
    signIn(email.trim());
    router.replace("/dashboard/");
  };

  const requireEmail = () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return false;
    }
    setError("");
    return true;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2 text-lg font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-sky-600 text-sm font-bold text-white">
            in
          </span>
          LeadPull
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          {stage === "form" && (
            <>
              <div className="mb-5 grid grid-cols-3 rounded-lg bg-zinc-100 p-1 text-sm dark:bg-zinc-800">
                {(
                  [
                    ["password", "Password"],
                    ["magic", "Magic link"],
                    ["otp", "Email OTP"],
                  ] as [Tab, string][]
                ).map(([t, label]) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTab(t);
                      setError("");
                    }}
                    className={`rounded-md px-2 py-1.5 transition-colors ${
                      tab === t
                        ? "bg-white font-medium shadow-sm dark:bg-zinc-700"
                        : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                className={inputCls}
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {tab === "password" && (
                <>
                  <label className="mb-1 mt-4 block text-sm font-medium">Password</label>
                  <input
                    className={inputCls}
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="mt-2 text-right">
                    <Link
                      href="/forgot-password/"
                      className="text-xs text-sky-600 hover:underline dark:text-sky-400"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </>
              )}

              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

              <button
                className={`${buttonCls} mt-5`}
                onClick={() => {
                  if (!requireEmail()) return;
                  if (tab === "password") {
                    if (!password) {
                      setError("Enter your password (demo accepts anything).");
                      return;
                    }
                    finish();
                  } else if (tab === "magic") {
                    setStage("magic-sent");
                  } else {
                    setStage("otp-sent");
                  }
                }}
              >
                {tab === "password"
                  ? "Sign in"
                  : tab === "magic"
                    ? "Send magic link"
                    : "Send one-time code"}
              </button>

              <p className="mt-4 text-center text-xs text-zinc-500">
                Demo mode: any email and password work. New members join by invite from the
                Users page.
              </p>
            </>
          )}

          {stage === "magic-sent" && (
            <div className="text-center">
              <p className="text-sm">
                We sent a magic link to <span className="font-medium">{email}</span>.
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                In the real app you would open your inbox — in the demo, click below.
              </p>
              <button className={`${buttonCls} mt-5`} onClick={finish}>
                Open magic link (demo)
              </button>
              <button
                className="mt-3 text-xs text-zinc-500 hover:underline"
                onClick={() => setStage("form")}
              >
                Back
              </button>
            </div>
          )}

          {stage === "otp-sent" && (
            <div>
              <p className="text-center text-sm">
                Enter the 6-digit code sent to <span className="font-medium">{email}</span>.
              </p>
              <input
                className={`${inputCls} mt-4 text-center text-lg tracking-[0.5em]`}
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              />
              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
              <button
                className={`${buttonCls} mt-5`}
                onClick={() => {
                  if (otp.length !== 6) {
                    setError("The code is 6 digits (demo accepts any).");
                    return;
                  }
                  finish();
                }}
              >
                Verify code
              </button>
              <button
                className="mx-auto mt-3 block text-xs text-zinc-500 hover:underline"
                onClick={() => {
                  setStage("form");
                  setOtp("");
                  setError("");
                }}
              >
                Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
