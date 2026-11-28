"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  RotateCcw,
  LogOut,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";

export const ResetDemoModal: React.FC = () => {
  const router = useRouter();
  const {
    resetDemoModalOpen,
    setResetDemoModalOpen,
    resetDemoAccount,
  } = useHuddle();

  const [loadingAction, setLoadingAction] = useState<
    "reset_stay" | "reset_logout" | null
  >(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!resetDemoModalOpen) return null;

  const handleReset = async (shouldLogout: boolean) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setLoadingAction(shouldLogout ? "reset_logout" : "reset_stay");

    try {
      const res = await resetDemoAccount(shouldLogout);
      if (!res.success) {
        setErrorMessage(res.error || "Unable to reset demo workspace.");
        setLoadingAction(null);
        return;
      }

      setSuccessMessage(
        shouldLogout
          ? "Demo workspace reset. Signing out..."
          : "Demo workspace returned to starting state.",
      );

      setTimeout(() => {
        setLoadingAction(null);
        setResetDemoModalOpen(false);
        if (shouldLogout) {
          router.push("/auth/login");
        }
      }, 600);
    } catch {
      setErrorMessage("An unexpected error occurred during reset.");
      setLoadingAction(null);
    }
  };

  const handleClose = () => {
    if (loadingAction) return;
    setErrorMessage(null);
    setSuccessMessage(null);
    setResetDemoModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] shadow-soft-lg p-6 sm:p-7">
        <button
          onClick={handleClose}
          disabled={loadingAction !== null}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors disabled:opacity-40 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/15 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 p-1.5 flex items-center justify-center shrink-0">
            <img
              src="/mascot_planning.svg"
              alt="Spark"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Reset sample data
            </h2>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
              Return your workspace and sample lessons to their starting state.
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
            <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <div className="space-y-3 mb-6">
          <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
            This will restore the demo account to its initial state:
          </p>

          <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 space-y-2 text-xs font-semibold">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
              <span>Resets your weekly plan back to Day 1</span>
            </div>
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
              <span>Clears completed lesson marks so you can practice again</span>
            </div>
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
              <span>Restores focus time metrics and progress counters</span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => handleReset(false)}
            disabled={loadingAction !== null}
            className="duo-button-primary w-full flex items-center justify-center gap-2 py-3 px-5 text-xs font-extrabold disabled:opacity-50 cursor-pointer"
          >
            {loadingAction === "reset_stay" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Resetting workspace...</span>
              </>
            ) : (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset and continue exploring</span>
              </>
            )}
          </button>

          <button
            onClick={() => handleReset(true)}
            disabled={loadingAction !== null}
            className="duo-button-secondary w-full flex items-center justify-center gap-2 py-2.5 px-5 text-xs font-extrabold disabled:opacity-50 cursor-pointer"
          >
            {loadingAction === "reset_logout" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Resetting and signing out...</span>
              </>
            ) : (
              <>
                <LogOut className="w-3.5 h-3.5" />
                <span>Reset and sign out</span>
              </>
            )}
          </button>

          <button
            onClick={handleClose}
            disabled={loadingAction !== null}
            className="w-full py-2 text-center text-xs font-bold text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
