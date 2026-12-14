"use client";

import { useEffect, useState } from "react";

export interface PerformanceTier {
  reducedMotion: boolean;
  allowWebGL: boolean;
  isTouchDevice: boolean;
  ready: boolean;
}

/**
 * Detects prefers-reduced-motion, pointer capability, and hardware concurrency
 * so low-end / mobile devices fall back cleanly from heavy 3D WebGL to CSS particles.
 */
export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>({
    reducedMotion: false,
    allowWebGL: false,
    isTouchDevice: false,
    ready: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");

    const evaluate = () => {
      const reducedMotion = motionQuery.matches;
      const isMobileWidth = window.innerWidth < 768;
      const isTouchDevice = pointerQuery.matches || isMobileWidth;

      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      const isLowEnd = cores <= 2 || memory <= 2;

      let webglSupported = false;
      if (!reducedMotion && !isLowEnd && !isMobileWidth) {
        try {
          const canvas = document.createElement("canvas");
          webglSupported = Boolean(
            canvas.getContext("webgl2") || canvas.getContext("webgl")
          );
        } catch {
          webglSupported = false;
        }
      }

      setTier({
        reducedMotion,
        allowWebGL: webglSupported,
        isTouchDevice,
        ready: true,
      });
    };

    evaluate();
    motionQuery.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  return tier;
}
