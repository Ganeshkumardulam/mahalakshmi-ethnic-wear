"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const { reducedMotion, isTouchDevice, ready } = usePerformanceTier();
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!ready) return;

    const alreadyVisited =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("mew_preloaded") === "1";

    // Render Hero immediately on mobile/touch, reduced-motion, or repeat session visits
    if (reducedMotion || isTouchDevice || alreadyVisited) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let current = 0;
    const start = performance.now();
    const duration = 680; // Snappy editorial reveal on desktop

    let raf = 0;
    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      current = Math.round(eased * 100);
      setPercent(current);

      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        window.sessionStorage.setItem("mew_preloaded", "1");
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [ready, reducedMotion, isTouchDevice, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] hidden flex-col items-center justify-center bg-[#2A1018] text-[#F8F3EC] lg:flex"
          aria-live="polite"
          aria-label="Loading Mahalakshmi Ethnic Wear"
        >
          {/* Radial deep maroon velvet glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(92,26,51,0.6) 0%, rgba(42,16,24,0.98) 68%)",
            }}
          />

          <div className="relative flex flex-col items-center">
            {/* Gold thread SVG ring drawing around logo */}
            <div className="relative flex h-40 w-40 items-center justify-center">
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 160 160"
                aria-hidden="true"
              >
                <circle
                  cx="80"
                  cy="80"
                  r="74"
                  fill="none"
                  stroke="rgba(201, 164, 92, 0.16)"
                  strokeWidth="1"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="74"
                  fill="none"
                  stroke="url(#goldThreadGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={465}
                  strokeDashoffset={465 - (465 * percent) / 100}
                />
                <defs>
                  <linearGradient
                    id="goldThreadGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#C9A45C" />
                    <stop offset="50%" stopColor="#F2DFB7" />
                    <stop offset="100%" stopColor="#C9A45C" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative h-28 w-28 overflow-hidden rounded-full border border-[#C9A45C]/40 shadow-[0_0_40px_rgba(201,164,92,0.2)]">
                <img
                  src={siteConfig.brand.logo}
                  alt="Mahalakshmi Ethnic Wear Emblem"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-6 text-[10px] font-semibold tracking-[0.34em] text-[#E6C995] uppercase">
              {siteConfig.brand.tagline}
            </p>

            <p className="font-editorial mt-2 text-3xl tracking-tight text-[#F8F3EC]">
              {siteConfig.brand.fullName}
            </p>

            <div className="mt-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.25em] text-[#C9A45C]">
              <span className="h-[1px] w-8 bg-[#C9A45C]/50" />
              <span className="tabular-nums">
                {String(percent).padStart(2, "0")}%
              </span>
              <span className="h-[1px] w-8 bg-[#C9A45C]/50" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
