"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

function CountUpStat({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { reducedMotion } = usePerformanceTier();
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!inView || reducedMotion) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export function WhySection() {
  const { reducedMotion } = usePerformanceTier();

  return (
    <section
      id="why"
      className="relative overflow-hidden bg-[var(--paper)] px-6 py-24 text-[var(--ink)] transition-colors duration-500 sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1260px]">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.why.eyebrow}</span>
          </div>

          <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.08] font-normal tracking-[-0.04em]">
            {siteConfig.why.titleLine1}
            <br />
            <em className="italic text-[#5C1A33]">
              {siteConfig.why.titleAccent}
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {siteConfig.why.cards.map((card, index) => (
            <motion.article
              key={card.number}
              initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden border border-[#D9B26F]/30 bg-[var(--cream)]/75 p-8 shadow-[0_14px_38px_rgba(42,16,24,0.06)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#D9B26F]/70 hover:shadow-[0_24px_54px_rgba(217,178,111,0.22)]"
            >
              {/* Animated gold top border */}
              <span
                className="absolute top-0 right-0 left-0 h-[2.5px] origin-left scale-x-35 bg-gradient-to-r from-[#D9B26F] via-[#F3DFB8] to-[#D9B26F] transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div className="flex items-baseline justify-between">
                <span className="font-editorial text-xl text-[#8B6740]">
                  {card.number}
                </span>
                <span className="font-editorial text-2xl text-[#5C1A33]">
                  <CountUpStat
                    target={card.statValue}
                    suffix={card.statSuffix}
                  />
                </span>
              </div>

              <span className="mt-1 block text-[8px] font-semibold tracking-[0.2em] text-[#8B6740] uppercase">
                {card.statLabel}
              </span>

              <h3 className="font-editorial mt-7 text-2xl font-normal text-[#4A1028]">
                {card.title}
              </h3>

              <p className="mt-3 text-xs leading-[1.85] text-[var(--muted)] sm:text-[13px]">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
