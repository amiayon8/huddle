"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useHuddle } from "../../context/HuddleContext";

export default function SignupPage() {
  const router = useRouter();
  const { isAuthenticated, authLoading, signup, setOnboardingActive, setActiveTab } =
    useHuddle();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("redirected_from_auth", "true");
      }
      setActiveTab("explore");
      router.push("/app?from=auth");
    }
  }, [isAuthenticated, authLoading, router, setActiveTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    const res = await signup(email, password, fullName);
    if (!res.success) {
      setErrorMsg(res.error || "Unable to create account. Please check your details.");
      setLoading(false);
    } else {
      setSuccessMsg("Account created successfully. Setting up your workspace...");
      if (typeof window !== "undefined") {
        sessionStorage.setItem("redirected_from_auth", "true");
      }
      setActiveTab("explore");
      setOnboardingActive(true);
      setTimeout(() => {
        router.push("/app?from=auth");
      }, 600);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] flex items-center justify-center">
        <div className="w-6 h-6 border-[3px] border-[#F46653] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] flex items-center justify-center p-4 sm:p-6 selection:bg-[#F46653] selection:text-white">
      <div className="w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[2px] border-black/10 dark:border-white/10 rounded-[32px] shadow-soft-lg p-7 sm:p-9 space-y-6 animate-in fade-in duration-150">
        <div className="flex items-center gap-3.5">
          <img
            src="/logo.svg"
            alt="Huddle"
            className="w-10 h-10 rounded-2xl object-contain shrink-0"
          />
          <div>
            <span className="ds-eyebrow text-[#F46653] block mb-0.5">Get Started</span>
            <h1 className="text-2xl font-black tracking-tighter leading-none text-[#1A1A1A] dark:text-[#FAFAF9]">
              Create an <span className="font-serif italic text-[#F46653] font-bold">account</span>
            </h1>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
              Start your deliberate practice plan.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 flex items-center gap-3.5">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-white dark:bg-[#222222] border border-black/10 dark:border-white/10 p-1.5 flex items-center justify-center shadow-xs">
            <img
              src="/mascot_planning.svg"
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs font-medium text-[#672C00] dark:text-[#FEC96B] leading-relaxed">
            Your plan includes practical exercises, architecture examples, and helpful code walkthroughs.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-[#FFF5F8] dark:bg-[#ED6295]/15 border-2 border-[#ED6295]/30 text-xs font-semibold text-[#AB0056] dark:text-[#FFBAE0] flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#ED6295] shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 border-2 border-[#00B875]/30 text-xs font-semibold text-[#007438] dark:text-[#6EE7B7] flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Full name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Rivera"
                className="ds-input w-full pl-10 pr-4 py-2.5 text-sm font-medium placeholder-[#99A1AF]"
              />
            </div>
          </div>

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
            <label className="text-xs font-bold tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="ds-input w-full pl-10 pr-4 py-2.5 text-sm font-medium placeholder-[#99A1AF]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="duo-button-primary relative overflow-hidden group w-full flex items-center justify-center gap-2 py-3 px-6 disabled:opacity-50 text-sm cursor-pointer"
          >
            <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin relative z-10" />
            ) : (
              <span className="relative z-10 flex items-center gap-2">
                <span>Create account and continue</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>

        <div className="pt-3 border-t-2 border-black/8 dark:border-white/10">
          <p className="text-center text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-[#F46653] hover:text-[#D73525] font-bold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
