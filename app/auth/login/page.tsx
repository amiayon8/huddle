"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { useHuddle } from "../../context/HuddleContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginDemo, authLoading } = useHuddle();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res && res.success) {
        if (typeof window !== "undefined") {
          sessionStorage.setItem("redirected_from_auth", "true");
        }
        router.push("/app?from=auth");
      } else {
        setErrorMsg(
          (res && res.error) ||
            "Please check your email and password and try again.",
        );
      }
    } catch {
      setErrorMsg("Unable to connect. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSignIn = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      await loginDemo();
      if (typeof window !== "undefined") {
        sessionStorage.setItem("redirected_from_auth", "true");
      }
      router.push("/app?from=auth");
    } catch {
      setErrorMsg("Unable to sign in with the demo account right now.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] flex items-center justify-center">
        <div className="w-6 h-6 border-[3px] border-[#2BA29D] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] flex items-center justify-center p-4 sm:p-6 selection:bg-[#2BA29D] selection:text-white">
      <div className="w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[2px] border-black/10 dark:border-white/10 rounded-[32px] shadow-soft-lg p-7 sm:p-9 space-y-6 animate-in fade-in duration-150">
        <div className="flex items-center gap-3.5">
          <img
            src="/logo.svg"
            alt="Huddle"
            className="w-10 h-10 rounded-2xl object-contain shrink-0"
          />
          <div>
            <span className="ds-eyebrow text-[#2BA29D] block mb-0.5">Huddle Workspace</span>
            <h1 className="text-2xl font-black tracking-tighter leading-none text-[#1A1A1A] dark:text-[#FAFAF9]">
              Welcome <span className="font-serif italic text-[#2BA29D] font-bold">back</span>
            </h1>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
              Sign in to continue where you left off.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#EEF8F7] dark:bg-[#2BA29D]/12 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/25 flex items-center gap-3.5">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-white dark:bg-[#222222] border border-black/10 dark:border-white/10 p-1.5 flex items-center justify-center shadow-xs">
            <img
              src="/mascot_idle.svg"
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs font-medium text-[#1A1A1A] dark:text-[#FAFAF9] leading-relaxed">
            A focused 20 minutes today keeps your momentum going and deepens what you learned yesterday.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-[#FFF5F8] dark:bg-[#ED6295]/15 border-2 border-[#ED6295]/30 text-xs font-semibold text-[#AB0056] dark:text-[#FFBAE0] flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#ED6295] shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="ds-input w-full pl-10 pr-4 py-2.5 text-sm font-medium placeholder-[#99A1AF]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-xs font-bold text-[#2BA29D] hover:text-[#1D7F7B] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="ds-input w-full pl-10 pr-4 py-2.5 text-sm font-medium placeholder-[#99A1AF]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="duo-button-primary relative overflow-hidden group w-full py-3 px-6 disabled:opacity-50 text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin relative z-10" />
            ) : (
              <span className="relative z-10 flex items-center gap-2">
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>

        <div className="relative flex items-center justify-center py-1">
          <div className="border-t-2 border-black/8 dark:border-white/10 w-full" />
          <span className="bg-white dark:bg-[#1A1A1A] px-3 text-xs font-bold uppercase tracking-widest text-[#6A7282] dark:text-[#99A1AF] absolute">
            or
          </span>
        </div>

        <button
          type="button"
          onClick={handleDemoSignIn}
          disabled={loading}
          className="duo-button-secondary w-full py-2.5 px-5 text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Continue with demo account</span>
        </button>

        <div className="text-center text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] pt-1">
          Do not have an account?{" "}
          <Link
            href="/auth/signup"
            className="text-[#2BA29D] hover:text-[#1D7F7B] font-bold hover:underline"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
