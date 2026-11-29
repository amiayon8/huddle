"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export const StatsBarSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    mass: 1,
  });

  const yOffset = useTransform(smooth, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      className="w-full relative z-20 py-20 md:py-24 overflow-hidden"
    >
      <motion.div style={{ y: yOffset }} className="px-section">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-4 2xl:gap-12 border-[3px] border-black/10 dark:border-white/12 py-12 lg:py-16 relative z-10 rounded-[32px] shadow-soft-lg px-6 lg:px-10 2xl:px-0 overflow-hidden bg-white dark:bg-[#1A1A1A]">
          <div className="flex-1 text-center w-full xl:w-auto min-w-0 xl:text-left xl:pl-8 2xl:pl-16">
            <div className="flex items-center justify-center xl:justify-start gap-3 mb-2">
              <div className="w-3.5 h-3.5 rounded-full animate-pulse bg-[#2BA29D]" />
              <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-[#6A7282] dark:text-[#99A1AF]">
                Sprint Cadence
              </span>
            </div>
            <p className="font-black tracking-tighter text-5xl sm:text-6xl 2xl:text-7xl truncate text-[#1A1A1A] dark:text-[#FAFAF9]">
              4-Day<span className="text-[#2BA29D]">.</span>
            </p>
          </div>

          <div className="w-32 h-[3px] xl:w-[3px] xl:h-28 block rounded-full shrink-0 bg-black/10 dark:bg-white/10" />

          <div className="flex-1 text-center w-full xl:w-auto min-w-0 xl:flex-[1.6]">
            <div className="flex items-center justify-center gap-2 mb-3 text-[#00B875]">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest">
                Zero-Penalty System
              </span>
            </div>
            <p className="font-black tracking-tighter text-2xl sm:text-3xl xl:text-3xl 2xl:text-4xl uppercase max-w-md xl:max-w-full mx-auto leading-[1.1] text-[#1A1A1A] dark:text-[#FAFAF9]">
              Proof-First Engineering Practice
            </p>
          </div>

          <div className="w-32 h-[3px] xl:w-[3px] xl:h-28 block rounded-full shrink-0 bg-black/10 dark:bg-white/10" />

          <div className="flex-1 text-center w-full xl:w-auto min-w-0 xl:text-right xl:pr-8 2xl:pr-16">
            <div className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-[#6A7282] dark:text-[#99A1AF] mb-2">
              Curated Tracks
            </div>
            <p className="font-black tracking-tighter text-5xl sm:text-6xl 2xl:text-7xl truncate text-[#1A1A1A] dark:text-[#FAFAF9]">
              6<span className="text-[#2BA29D]">+</span>
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const AttentionOrbSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const crosshairScale = useTransform(scrollYProgress, [0, 0.3], [1, 4]);
  const crosshairOpacity = useTransform(scrollYProgress, [0.22, 0.36], [1, 0]);
  const orbScale = useTransform(scrollYProgress, [0.25, 0.88], [0.5, 3.2]);
  const orbOpacity = useTransform(scrollYProgress, [0.26, 0.48], [0, 1]);

  const introY = useTransform(scrollYProgress, [0.08, 0.38], ["0%", "-140%"]);
  const introOpacity = useTransform(scrollYProgress, [0.18, 0.38], [1, 0]);

  const outroScale = useTransform(scrollYProgress, [0.4, 0.6], [0.88, 1]);
  const outroOpacity = useTransform(scrollYProgress, [0.42, 0.56], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.4, 0.6], [48, 0]);

  const exitOpacity = useTransform(scrollYProgress, [0.92, 1], [1, 0]);
  const exitScale = useTransform(scrollYProgress, [0.92, 1], [1, 0.98]);

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] z-30 bg-[#FAFAF9] dark:bg-[#111111]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        <motion.div
          style={{ opacity: exitOpacity, scale: exitScale }}
          className="w-full h-full relative flex items-center justify-center will-change-transform"
        >
          {/* Expanding Crosshair Target Ring */}
          <motion.div
            style={{ scale: crosshairScale, opacity: crosshairOpacity }}
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none will-change-transform"
          >
            <div className="relative w-[42vw] h-[42vw] max-w-[480px] max-h-[480px] border border-black/75 dark:border-white/70 rounded-full flex items-center justify-center bg-white/50 dark:bg-black/30 backdrop-blur-xs">
              <div className="absolute inset-0 border border-black/15 dark:border-white/15 rounded-full scale-75" />
              <div className="absolute inset-0 border border-black/8 dark:border-white/8 rounded-full scale-50" />
              <div className="absolute top-0 bottom-0 w-px bg-black/15 dark:bg-white/15" />
              <div className="absolute left-0 right-0 h-px bg-black/15 dark:bg-white/15" />
            </div>
          </motion.div>

          {/* Expanding Deepstash Multi-Layer Ambient Orb */}
          <motion.div
            style={{ scale: orbScale, opacity: orbOpacity }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none will-change-transform"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-[38vw] h-[38vw] bg-[radial-gradient(circle,rgba(235,171,35,0.75)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(235,171,35,0.4)_0%,transparent_70%)]" />
              <div className="absolute w-[34vw] h-[34vw] border-[3px] border-[#2BA29D]/30 rounded-[40%] border-dashed animate-spin-slow" />
              <div className="absolute w-[31vw] h-[31vw] border-2 border-[#ED6295]/30 rounded-[35%]" />
              <div className="absolute w-[36vw] h-[36vw] bg-[radial-gradient(circle,rgba(43, 162, 157,0.6)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(43, 162, 157,0.4)_0%,transparent_70%)]" />
              <div className="absolute w-[30vw] h-[38vw] bg-[radial-gradient(circle,rgba(237,98,149,0.5)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(237,98,149,0.35)_0%,transparent_70%)]" />
            </div>
          </motion.div>

          {/* Kinetic Typography Swap */}
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none px-4 md:px-6">
            <motion.div
              style={{ y: introY, opacity: introOpacity }}
              className="absolute text-center bg-[#FAFAF9]/90 dark:bg-[#111111]/90 p-5 rounded-3xl will-change-transform"
            >
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif italic text-[#6A7282] dark:text-[#99A1AF] leading-tight">
                Your focus is your <br />
                last real leverage...
              </h2>
            </motion.div>

            <motion.div
              style={{ scale: outroScale, opacity: outroOpacity, y: outroY }}
              className="absolute text-center flex flex-col items-center will-change-transform"
            >
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.84] uppercase text-[#1A1A1A] dark:text-[#FAFAF9]">
                Do not <br />
                <span className="text-white drop-shadow-lg">
                  Waste it
                </span>
              </h2>
              <p className="text-base sm:text-xl md:text-2xl font-bold tracking-[0.22em] uppercase mt-5 md:mt-8 text-[#1A1A1A] dark:text-[#FAFAF9]">
                On endless watchlists.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
