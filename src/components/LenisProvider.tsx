"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const { reducedMotion, isTouchDevice, ready } = usePerformanceTier();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ready) return;

    // On mobile/touch or reduced-motion, keep native OS momentum scroll for zero lag
    if (reducedMotion || isTouchDevice) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const doc = document.documentElement;
          const max = doc.scrollHeight - window.innerHeight;
          setProgress(max > 0 ? window.scrollY / max : 0);
        });
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", (e: { progress?: number }) => {
      ScrollTrigger.update();
      if (typeof e.progress === "number") {
        setProgress(e.progress);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [ready, reducedMotion, isTouchDevice]);

  return (
    <>
      {/* Global gold scroll progress hairline */}
      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-[80] h-[2.5px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C9A45C] via-[#F2DFB7] to-[#C9A45C] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      {children}
    </>
  );
}
