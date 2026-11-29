"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import { useHuddle } from "../../context/HuddleContext";
import { resetPasswordUser } from "../../lib/supabase";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { isAuthenticated, authLoading, setActiveTab } = useHuddle();

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
    if (!email) return;
    setErrorMessage(null);
    setLoading(true);

    const res = await resetPasswordUser(email);
    setLoading(false);

    if (!res.success) {
      setErrorMessage(res.error || "Unable to send password recovery email.");
    } else {
      setSent(true);
    }
  };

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
            <span className="ds-eyebrow text-[#2BA29D] block mb-0.5">Account Recovery</span>
            <h1 className="text-2xl font-black tracking-tighter leading-none text-[#1A1A1A] dark:text-[#FAFAF9]">
              Reset your <span className="font-serif italic text-[#2BA29D] font-bold">password</span>
            </h1>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
              Enter your account email to receive a recovery link.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#EDFEFF] dark:bg-[#2CC8FF]/12 border-2 border-[#DEFAFF] dark:border-[#2CC8FF]/25 flex items-center gap-3.5">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-white dark:bg-[#222222] border border-black/10 dark:border-white/10 p-1.5 flex items-center justify-center shadow-xs">
            <img
              src="/mascot_thinking.svg"
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs font-medium text-[#0088C5] dark:text-[#DEFAFF] leading-relaxed">
            Enter the email address registered with your account and we will send you instructions to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="p-5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 border-2 border-[#00B875]/30 text-xs text-[#007438] dark:text-[#6EE7B7] space-y-2.5">
            <div className="flex items-center gap-2 font-extrabold text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
              <span>Password recovery link sent</span>
            </div>
            <p className="leading-relaxed text-xs font-medium opacity-90">
              If an account exists for <strong>{email}</strong>, you will receive an email shortly with instructions to choose a new password.
            </p>
            <div className="pt-2">
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2BA29D] hover:text-[#1D7F7B] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to sign in</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-[#FFF5F8] dark:bg-[#ED6295]/15 border-2 border-[#ED6295]/30 text-xs font-semibold text-[#AB0056] dark:text-[#FFBAE0] flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#ED6295] shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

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

            <button
              type="submit"
              disabled={loading}
              className="duo-button-primary relative overflow-hidden group w-full flex items-center justify-center gap-2 py-3 px-6 disabled:opacity-50 text-sm cursor-pointer"
            >
              <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin relative z-10" />
              ) : (
                <span className="relative z-10">Send recovery link</span>
              )}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to sign in</span>
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
