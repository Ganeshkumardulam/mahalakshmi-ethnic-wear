"use client";

import { useEffect, useState } from "react";

export interface PerformanceTier {
  reducedMotion: boolean;
  allowWebGL: boolean;
  isTouchDevice: boolean;
  saveData: boolean;
  ready: boolean;
}

/**
 * Detects prefers-reduced-motion, touch/mobile screens, data-saver mode,
 * and hardware concurrency so mobile & low-end devices stay silky fast.
 */
export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>({
    reducedMotion: false,
    allowWebGL: false,
    isTouchDevice: true,
    saveData: false,
    ready: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");

    const evaluate = () => {
      const reducedMotion = motionQuery.matches;
      const isMobileWidth = window.innerWidth < 1024;
      const isTouchDevice = pointerQuery.matches || isMobileWidth;

      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean; effectiveType?: string };
      };
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = nav.deviceMemory ?? 8;
      const saveData = Boolean(
        nav.connection?.saveData ||
          nav.connection?.effectiveType === "2g" ||
          nav.connection?.effectiveType === "slow-2g"
      );
      const isLowEnd = cores <= 2 || memory <= 2;

      let webglSupported = false;
      if (!reducedMotion && !isLowEnd && !isTouchDevice && !saveData) {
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
        saveData,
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
