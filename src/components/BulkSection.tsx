"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

const BulkCoin3D = dynamic(() => import("./BulkCoin3D"), {
  ssr: false,
});

interface BulkSectionProps {
  onSelectInterest?: (interest: string) => void;
}

export function BulkSection({ onSelectInterest }: BulkSectionProps) {
  const { allowWebGL, reducedMotion } = usePerformanceTier();

  return (
    <section className="relative overflow-hidden bg-[#EFE6D8] px-6 py-24 text-[#242020] sm:px-10 md:py-28 lg:px-16">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 md:grid-cols-[auto_1.15fr_0.95fr] md:gap-12">
        {/* 3D Rotating Gold Emblem Coin (or crisp CSS monogram medallion fallback) */}
        <div className="flex justify-start md:justify-center">
          {allowWebGL ? (
            <BulkCoin3D />
          ) : (
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#D9B26F] bg-[#2A1018] shadow-[0_14px_34px_rgba(42,16,24,0.28)] sm:h-32 sm:w-32">
              <img
                src={siteConfig.brand.logo}
                alt="Mahalakshmi Gold Emblem"
                className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
              />
              <span
                className="animate-spin-slow pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#D9B26F]/65"
                aria-hidden="true"
              />
            </div>
          )}
        </div>

        {/* Center Editorial Title */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.bulk.eyebrow}</span>
          </div>

          <h2 className="font-editorial mt-4 text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.06] font-normal tracking-[-0.04em]">
            {siteConfig.bulk.titleLine1}
            <br />
            <em className="italic text-[#5C1A33]">
              {siteConfig.bulk.titleAccent}
            </em>
          </h2>
        </motion.div>

        {/* Right Copy + CTA */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-xs leading-[1.9] text-[#5E544C] sm:text-sm">
            {siteConfig.bulk.copy}
          </p>

          <div className="mt-7">
            <MagneticButton
              href={siteConfig.bulk.cta.href}
              onClick={() => onSelectInterest?.(siteConfig.bulk.cta.interest)}
              cursorLabel="Bulk"
              strength={0.2}
              className="border-b border-[#5C1A33]/40 pb-2 text-[11px] font-semibold tracking-[0.12em] text-[#5C1A33] uppercase hover:border-[#D9B26F] hover:text-[#4A1028]"
            >
              <span>{siteConfig.bulk.cta.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
