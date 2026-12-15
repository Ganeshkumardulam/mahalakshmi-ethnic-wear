"use client";

import { useEffect, useState } from "react";

export type WebGLTier = "off" | "lite" | "full";

export interface PerformanceTier {
  reducedMotion: boolean;
  /** true when WebGL 3D may run (lite on phones, full on desktop) */
  allowWebGL: boolean;
  webglTier: WebGLTier;
  isTouchDevice: boolean;
  isMobile: boolean;
  saveData: boolean;
  ready: boolean;
}

let cached: PerformanceTier | null = null;

let glSupport: boolean | null = null;
function detectWebGL(): boolean {
  if (glSupport !== null) return glSupport;
  glSupport = probeWebGL();
  return glSupport;
}

function probeWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as
      | WebGLRenderingContext
      | null;
    if (!gl) return false;
    // Release the probe context straight away so mobile browsers don't hit context limits
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function evaluate(): PerformanceTier {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const isMobile = window.innerWidth < 768;
  const isTouchDevice = coarse || window.innerWidth < 1024;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const saveData = Boolean(
    nav.connection?.saveData ||
      nav.connection?.effectiveType === "2g" ||
      nav.connection?.effectiveType === "slow-2g"
  );
  const veryLowEnd = cores <= 2 || memory <= 1;

  let webglTier: WebGLTier = "off";
  if (!reducedMotion && !saveData && !veryLowEnd && detectWebGL()) {
    // Phones get the same 3D scenes with fewer particles & capped pixel ratio
    webglTier = isTouchDevice || memory <= 4 ? "lite" : "full";
  }

  return {
    reducedMotion,
    allowWebGL: webglTier !== "off",
    webglTier,
    isTouchDevice,
    isMobile,
    saveData,
    ready: true,
  };
}

/**
 * Detects reduced-motion, touch/mobile screens, data-saver mode and device
 * strength. Unlike the old version, phones DO get 3D — in a lighter "lite" tier.
 */
export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>(
    cached ?? {
      reducedMotion: false,
      allowWebGL: false,
      webglTier: "off",
      isTouchDevice: true,
      isMobile: true,
      saveData: false,
      ready: false,
    }
  );

  useEffect(() => {
    if (!cached) cached = evaluate();
    setTier(cached);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let t = 0;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        const next = evaluate();
        // Only re-render when something that matters actually changed
        if (
          !cached ||
          next.webglTier !== cached.webglTier ||
          next.isTouchDevice !== cached.isTouchDevice ||
          next.isMobile !== cached.isMobile ||
          next.reducedMotion !== cached.reducedMotion
        ) {
          cached = next;
          setTier(next);
        }
      }, 250);
    };
    motionQuery.addEventListener("change", refresh);
    window.addEventListener("resize", refresh, { passive: true });
    return () => {
      window.clearTimeout(t);
      motionQuery.removeEventListener("change", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  return tier;
}
