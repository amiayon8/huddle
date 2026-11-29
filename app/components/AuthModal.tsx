"use client";

import React, { useState } from "react";
import {
  X,
  ArrowRight,
  Check,
  Mail,
  Lock,
  User as UserIcon,
  AlertCircle,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { signInUser, signUpUser, resetPasswordUser } from "../lib/supabase";

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    closeAuthModal,
    authMode,
    setOnboardingActive,
    updateUserProfile,
    loginDemo,
    isAuthenticated,
  } = useHuddle();
  const [mode, setMode] = useState<"welcome" | "login" | "signup" | "forgot">(
    authMode || "welcome",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  React.useEffect(() => {
    if (authMode) {
      setMode(authMode);
    }
  }, [authMode]);

  if (!authModalOpen || isAuthenticated) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      if (mode === "signup") {
        const { user, error } = await signUpUser(email, password, fullName);
        if (error) {
          setErrorMessage(error);
          setLoading(false);
          return;
        }

        if (user) {
          updateUserProfile({ name: fullName || "Engineer", email });
          setSuccessMessage("Account created successfully.");
          setTimeout(() => {
            closeAuthModal();
            setOnboardingActive(true);
            setLoading(false);
          }, 500);
        }
      } else if (mode === "login") {
        const { user, error } = await signInUser(email, password);
        if (error) {
          setErrorMessage(error);
          setLoading(false);
          return;
        }

        if (user) {
          setSuccessMessage("Signed in successfully.");
          setTimeout(() => {
            closeAuthModal();
            setLoading(false);
          }, 500);
        }
      } else if (mode === "forgot") {
        const res = await resetPasswordUser(email);
        if (!res.success) {
          setErrorMessage(res.error || "Unable to send password reset email.");
          setLoading(false);
          return;
        }
        setSuccessMessage(`Password reset link sent to ${email}`);
        setTimeout(() => {
          setMode("login");
          setLoading(false);
        }, 1200);
      }
    } catch {
      setErrorMessage("An unexpected authentication error occurred.");
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      await loginDemo();
      setSuccessMessage("Signed in with demo account.");
      setTimeout(() => {
        closeAuthModal();
        setLoading(false);
      }, 400);
    } catch {
      setErrorMessage("Unable to open demo account.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[32px] shadow-soft-lg p-6 sm:p-8">
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#99A1AF] dark:hover:text-white hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/30 p-1.5 flex items-center justify-center shrink-0">
            <img
              src="/mascot_idle.svg"
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Huddle
            </h2>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
              Hands-on deliberate practice for engineers.
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#FFEBF5] dark:bg-[#ED6295]/15 border-2 border-[#ED6295]/30 text-xs font-semibold text-[#AB0056] dark:text-[#FFBAE0] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#ED6295] shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 border-2 border-[#00B875]/30 text-xs font-semibold text-[#007438] dark:text-[#6EE7B7] flex items-center gap-2">
            <Check className="w-4 h-4 text-[#00B875] shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {mode === "welcome" && (
          <div className="space-y-3.5">
            <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-xs font-medium leading-relaxed text-[#4A5565] dark:text-[#D1D5DC]">
              Sign in or create an account to save your study plans, track your daily progress, and resume anytime.
            </div>

            <button
              onClick={() => setMode("signup")}
              className="duo-button-primary w-full flex items-center justify-center gap-2 py-3 px-5 text-xs font-extrabold cursor-pointer"
            >
              <span>Create an account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMode("login")}
              className="duo-button-secondary w-full flex items-center justify-center gap-2 py-3 px-5 text-xs font-extrabold cursor-pointer"
            >
              <span>Sign in with existing account</span>
            </button>

            <button
              onClick={handleDemoLogin}
              className="w-full py-2 flex items-center justify-center gap-2 text-center text-xs font-bold text-[#6A7282] hover:text-[#2BA29D] dark:text-[#99A1AF] transition-colors cursor-pointer"
            >
              <span>Continue with demo account</span>
            </button>
          </div>
        )}

        {(mode === "login" || mode === "signup") && (
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h3>

            {mode === "signup" && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Full name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-3 w-3.5 h-3.5 text-[#6A7282]" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="ds-input w-full pl-9 pr-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-3.5 h-3.5 text-[#6A7282]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="ds-input w-full pl-9 pr-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-[11px] font-bold text-[#2BA29D] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-3.5 h-3.5 text-[#6A7282]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="ds-input w-full pl-9 pr-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="duo-button-primary w-full py-3 px-5 disabled:opacity-50 text-xs font-extrabold cursor-pointer"
            >
              {loading ? (
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin mx-auto" />
              ) : mode === "signup" ? (
                "Create account"
              ) : (
                "Sign in"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setErrorMessage(null);
                setMode(mode === "signup" ? "login" : "signup");
              }}
              className="w-full text-center text-xs font-bold text-[#6A7282] hover:text-[#2BA29D] dark:text-[#99A1AF] pt-1 cursor-pointer"
            >
              {mode === "signup"
                ? "Already have an account? Sign in"
                : "Do not have an account? Create one"}
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Reset your password
            </h3>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
              Enter your email address and we will send you instructions to reset your password.
            </p>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="duo-button-primary w-full py-3 px-5 text-xs font-extrabold cursor-pointer"
            >
              {loading ? "Sending..." : "Send reset link"}
            </button>

            <button
              type="button"
              onClick={() => setMode("login")}
              className="w-full text-center text-xs font-bold text-[#6A7282] hover:text-[#2BA29D] dark:text-[#99A1AF] pt-1 cursor-pointer"
            >
              Return to sign in
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
