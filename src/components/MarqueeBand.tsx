"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

export function MarqueeBand() {
  const { reducedMotion } = usePerformanceTier();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [-2000, 2000], [-2.5, 2.5], {
    clamp: true,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 100) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.15) directionRef.current = -1;
    else if (vf > 0.15) directionRef.current = 1;

    // 1.35% per second (~37s per 50% loop) with gentle scroll-velocity boost
    const baseSpeed = 1.35;
    const boost = Math.abs(vf) * 1.1;
    const moveBy = directionRef.current * -(baseSpeed + boost) * dt;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const xPercent = useTransform(baseX, (v) => `${v}%`);
  const items = [...siteConfig.marqueeBand, ...siteConfig.marqueeBand];

  return (
    <section
      aria-label="Your Boutique Akka, custom designs, thoughtful craft"
      className="relative overflow-hidden border-y border-[#D9B26F]/30 bg-[#4A1028] py-5 text-[#F3DFB8]"
    >
      <motion.div
        style={{ x: reducedMotion ? "0%" : xPercent }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {items.map((label, idx) => (
          <div key={idx} className="flex items-center gap-9 px-5">
            <span className="font-editorial text-lg italic tracking-wide text-[#F3DFB8] sm:text-xl">
              {label}
            </span>
            <span className="text-sm text-[#D9B26F]" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
