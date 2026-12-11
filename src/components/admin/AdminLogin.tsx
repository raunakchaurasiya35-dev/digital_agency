"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiArrowUpRight, FiLock, FiShield } from "react-icons/fi";

export default function AdminLogin() {
  const router = useRouter();
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [setupAvailable, setSetupAvailable] = useState(true);
  const [setupSecretRequired, setSetupSecretRequired] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [setupSecret, setSetupSecret] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Unable to check admin status.");
        if (!active) return;
        if (result.authenticated) router.replace("/admin");
        setConfigured(Boolean(result.configured));
        setSetupAvailable(Boolean(result.setupAvailable));
        setSetupSecretRequired(Boolean(result.setupSecretRequired));
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to connect.");
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: configured ? "login" : "register",
          email,
          password,
          ...(configured ? {} : { setupSecret }),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Authentication failed.");
      router.replace("/admin");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#080B12] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#10141E] shadow-2xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_25%_30%,rgba(239,35,38,0.28),transparent_52%),linear-gradient(145deg,#17121A,#090B11_65%)] p-12 lg:flex">
            <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -bottom-12 -right-4 h-64 w-64 rounded-full border border-white/10" />
            <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold tracking-wide text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#EF2326]" />
              YASH DIGITAL · CONTROL ROOM
            </div>
            <div className="relative z-10 max-w-md">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-300">One place to run it all</p>
              <h1 className="mt-4 text-5xl font-extrabold leading-[1.08] tracking-tight">
                Make every part of your agency work.
              </h1>
              <p className="mt-5 text-base leading-7 text-slate-400">
                Manage your leads, services, stories, clients and reviews from a focused workspace.
              </p>
            </div>
            <p className="relative z-10 text-xs text-slate-500">Private access · Secure session · MongoDB powered</p>
          </div>

          <div className="flex min-h-[620px] flex-col justify-center p-7 sm:p-12">
            <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EF2326] text-white">Y</span>
              Yash Digital
              <FiArrowUpRight className="ml-1 text-slate-500" />
            </Link>

            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-200">
                <FiShield /> {configured === null ? "Checking secure access" : configured ? "Admin sign in" : "One-time account setup"}
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight">
                {configured === null
                  ? "Preparing your sign-in"
                  : configured
                    ? "Welcome back"
                    : "Set up your admin account"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {configured === null
                  ? "Please wait while we securely check your account."
                  : configured
                    ? "Sign in to manage your website."
                    : "Create your private sign-in once. Your account will be the only admin account for this website."}
              </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
              {!configured && !setupAvailable ? (
                <p role="alert" className="rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm leading-6 text-amber-100">
                  Secure setup is not ready yet. Please contact the person who manages your website. Your sign-in will be available once they finish setup.
                </p>
              ) : null}
              {configured !== null && (configured || setupAvailable) && (
                <>
                  {!configured && setupSecretRequired && (
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-slate-300">One-time setup code</span>
                      <input
                        type="password"
                        autoComplete="off"
                        required
                        maxLength={512}
                        value={setupSecret}
                        onChange={(event) => setSetupSecret(event.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0A0D14] px-4 py-3.5 text-sm text-white outline-none transition focus:border-red-400/70"
                        placeholder="Enter the code provided by your website support"
                      />
                      <span className="mt-1.5 block text-xs leading-5 text-slate-500">If you do not have this code, ask the person who set up your website.</span>
                    </label>
                  )}
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-slate-300">Your email address</span>
                    <input
                      type="email"
                      autoComplete="username"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#0A0D14] px-4 py-3.5 text-sm text-white outline-none transition focus:border-red-400/70"
                      placeholder="you@company.com"
                    />
                    {!configured && <span className="mt-1.5 block text-xs text-slate-500">Use an email address you can access.</span>}
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-slate-300">{configured ? "Password" : "Create a password"}</span>
                    <div className="relative">
                      <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="password"
                        autoComplete={configured ? "current-password" : "new-password"}
                        required
                        minLength={configured ? 1 : 12}
                        maxLength={72}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0A0D14] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition focus:border-red-400/70"
                        placeholder={configured ? "Enter your password" : "Use at least 12 characters"}
                      />
                    </div>
                    {!configured && <span className="mt-1.5 block text-xs text-slate-500">Use at least 12 characters and keep it somewhere safe.</span>}
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-xl bg-[#EF2326] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {busy ? "Please wait…" : configured ? "Sign in" : "Create my account"}
                  </button>
                </>
              )}
              {error && (
                <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </p>
              )}
            </form>

            <p className="mt-7 text-center text-xs text-slate-500">
              <Link href="/" className="hover:text-slate-300">← Return to the website</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
