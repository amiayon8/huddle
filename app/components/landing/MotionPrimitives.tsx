"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RotateCw, X } from "lucide-react";

interface HorizontalStickyTrackProps {
  id?: string;
  title: React.ReactNode;
  headerActions?: React.ReactNode;
  mobileHeaderActions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  stickyBackground?: string;
  gap?: number;
}

export const HorizontalStickyTrack: React.FC<HorizontalStickyTrackProps> = ({
  id,
  title,
  headerActions,
  mobileHeaderActions,
  children,
  className = "",
  stickyBackground = "bg-[#FAFAF9] dark:bg-[#111111]",
  gap = 32,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [scrollRange, setScrollRange] = useState(0);
  const [sectionHeight, setSectionHeight] = useState("260vh");
  const [activeIndex, setActiveIndex] = useState(0);

  const childArray = React.Children.toArray(children);

  const setMobileItemRef = useCallback(
    (el: HTMLDivElement | null, idx: number) => {
      mobileItemRefs.current[idx] = el;
    },
    [],
  );

  // Mobile snap-carousel active card tracking via IntersectionObserver
  useEffect(() => {
    const root = mobileCarouselRef.current;
    if (!root) return;

    const ratios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = mobileItemRefs.current.indexOf(
            entry.target as HTMLDivElement,
          );
          if (idx !== -1) {
            ratios.set(idx, entry.intersectionRatio);
          }
        });
        let bestRatio = 0;
        let bestIdx = 0;
        ratios.forEach((ratio, idx) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });
        if (bestRatio > 0) setActiveIndex(bestIdx);
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    mobileItemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [childArray.length]);

  // Measure horizontal scroll overflow & dynamically size outer sticky runway
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const updateMetrics = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const vw = window.innerWidth;
      const maxContent = Math.min(vw, 1440);
      const sidePad = Math.max(0, vw - maxContent);
      const distance = Math.max(0, trackWidth - vw + sidePad * 0.5);
      setScrollRange(distance);
      setSectionHeight(
        vw >= 1024 ? `${Math.round(0.65 * distance + window.innerHeight)}px` : "auto",
      );
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(trackEl);
    window.addEventListener("resize", updateMetrics);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [childArray.length]);

  // Allow trackpad horizontal wheel to advance vertical sticky rail naturally on desktop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && e.deltaX !== 0) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX, behavior: "instant" as ScrollBehavior });
      }
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const syncListener = () => {
      if (mq.matches) {
        el.addEventListener("wheel", onWheel, { passive: false });
      } else {
        el.removeEventListener("wheel", onWheel);
      }
    };
    syncListener();
    mq.addEventListener("change", syncListener);
    return () => {
      el.removeEventListener("wheel", onWheel);
      mq.removeEventListener("change", syncListener);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Exact Deepstash spring curve: stiffness 120, damping 25, mass 1
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 1,
  });

  const translateX = useTransform(smoothProgress, [0, 1], [0, -scrollRange]);

  return (
    <section id={id} className="relative w-full">
      {/* Mobile / Tablet Snap Carousel */}
      <div className={`lg:hidden py-20 sm:py-24 flex flex-col relative ${className}`}>
        <div className="px-section mb-5">
          <h2 className="text-4xl sm:text-6xl font-black text-inherit tracking-tighter leading-[0.88]">
            {title}
          </h2>
        </div>

        {(mobileHeaderActions || headerActions) && (
          <div className="mb-5">{mobileHeaderActions || headerActions}</div>
        )}

        <div
          ref={mobileCarouselRef}
          className="flex-1 w-full overflow-x-auto snap-x snap-mandatory flex gap-5 px-section pb-12 pt-6 no-scrollbar"
        >
          {childArray.map((child, idx) => (
            <div
              key={idx}
              ref={(el) => setMobileItemRef(el, idx)}
              className="snap-center shrink-0 first:ml-0 last:mr-4"
            >
              {React.isValidElement<{ isActive?: boolean }>(child)
                ? React.cloneElement(child, { isActive: idx === activeIndex })
                : child}
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Sticky Horizontal Scroll Track */}
      <div
        ref={containerRef}
        className="hidden lg:block relative will-change-transform"
        style={{ height: sectionHeight }}
      >
        <div
          className={`sticky top-0 h-screen flex flex-col justify-center overflow-hidden transition-colors ${stickyBackground}`}
        >
          <div className={`w-full h-auto flex flex-col ${className}`}>
            <div className="px-section mb-12">
              <div className="flex items-end justify-between gap-8">
                <h2 className="text-6xl xl:text-7xl font-black text-inherit tracking-tighter leading-[0.86]">
                  {title}
                </h2>
                {headerActions && <div className="shrink-0">{headerActions}</div>}
              </div>
            </div>

            <div className="relative w-full">
              <motion.div
                ref={trackRef}
                style={{ x: translateX, gap }}
                className="flex px-section w-max items-center will-change-transform"
              >
                {childArray.map((child, idx) => (
                  <div key={idx} className="shrink-0">
                    {child}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export interface FlipCardData {
  title: string;
  description?: string;
  bgClass: string;
  textClass: string;
  visual: React.ReactNode;
  detailText: React.ReactNode;
}

interface ParallaxCardProps {
  card: FlipCardData;
  isActive?: boolean;
}

export const ParallaxCard: React.FC<ParallaxCardProps> = ({
  card,
  isActive = false,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div className="shrink-0 w-[76vw] max-w-[330px] h-[470px] sm:h-[510px] md:w-[340px] lg:w-[360px] xl:w-[380px] lg:h-[520px] [perspective:1000px] group/card cursor-pointer">
      <motion.div
        initial={false}
        animate={{
          rotateY: flipped ? 180 : 0,
          y: hovered || isActive ? -15 : 0,
        }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 200,
          damping: 25,
          mass: 1.2,
        }}
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Face */}
        <div
          onClick={() => setFlipped(true)}
          className={`absolute inset-0 rounded-[32px] overflow-hidden flex flex-col justify-between p-7 sm:p-8 border-[3px] border-black/10 dark:border-white/15 shadow-soft-lg ${card.bgClass} ${card.textClass}`}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          <div className="relative z-20 pointer-events-none">
            <h3 className="text-3xl sm:text-4xl font-black leading-[0.92] tracking-tighter mb-2.5 break-words">
              {card.title}
            </h3>
            {card.description && (
              <p className="text-sm font-bold opacity-75 leading-snug max-w-[240px]">
                {card.description}
              </p>
            )}
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center overflow-hidden my-3">
            {card.visual}
          </div>

          <div className="relative z-30 flex justify-end">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(true);
              }}
              aria-label={`Flip ${card.title} for details`}
              className="bg-black/8 dark:bg-white/12 hover:bg-black/15 dark:hover:bg-white/20 backdrop-blur-md border border-black/10 dark:border-white/15 text-current p-3.5 rounded-full transition-transform duration-200 hover:scale-110 shadow-xs cursor-pointer"
            >
              <RotateCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Back Face */}
        <div
          onClick={() => setFlipped(false)}
          className={`absolute inset-0 rounded-[32px] overflow-hidden flex flex-col items-start justify-between p-7 sm:p-9 text-left border-[3px] border-black/10 dark:border-white/15 shadow-soft-lg ${card.bgClass} ${card.textClass}`}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="space-y-5">
            <h4 className="text-2xl sm:text-3xl font-black leading-[0.95] tracking-tighter">
              {card.title}
            </h4>
            <div className="text-sm sm:text-base font-medium leading-relaxed opacity-85">
              {card.detailText}
            </div>
          </div>

          <div className="w-full flex justify-end">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(false);
              }}
              aria-label={`Flip ${card.title} back`}
              className="bg-black/8 dark:bg-white/12 hover:bg-black/15 dark:hover:bg-white/20 backdrop-blur-md border border-black/10 dark:border-white/15 text-current p-3.5 rounded-full transition-transform duration-200 hover:scale-110 shadow-xs cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
