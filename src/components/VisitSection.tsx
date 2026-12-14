"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

export function VisitSection() {
  const { reducedMotion } = usePerformanceTier();

  return (
    <section
      id="visit"
      className="relative overflow-hidden bg-[var(--cream)] px-6 py-24 text-[var(--ink)] transition-colors duration-500 sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
              <span className="h-[1px] w-7 bg-current" />
              <span>{siteConfig.visit.eyebrow}</span>
            </div>

            <h2 className="font-editorial mt-4 text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.06] font-normal tracking-[-0.04em]">
              {siteConfig.visit.titleLine1}
              <br />
              <em className="italic text-[#5C1A33]">
                {siteConfig.visit.titleAccent}
              </em>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end md:text-right">
            <p className="max-w-sm text-xs leading-[1.9] text-[var(--muted)] sm:text-sm">
              {siteConfig.visit.copy}
            </p>
            <MagneticButton
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              cursorLabel="Map"
              className="border border-[#5C1A33] bg-[#4A1028] px-6 py-3.5 text-[10px] font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-[0_10px_28px_rgba(74,16,40,0.18)] hover:bg-[#5C1A33]"
            >
              <span>{siteConfig.visit.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9B26F]" />
            </MagneticButton>
          </div>
        </div>

        {/* Styled Maroon/Cream Frame Around Real Embedded Google Map + Animated Pin */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mt-12 h-[320px] overflow-hidden border border-[#D9B26F]/50 bg-[#EFE6D8] shadow-[0_24px_60px_rgba(42,16,24,0.12)] sm:h-[380px]"
        >
          <iframe
            title="Mahalakshmi Ethnic Wear Boutique Location Map"
            src={siteConfig.contact.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 sepia-[0.28] contrast-[1.03] saturate-[0.85]"
          />

          {/* Subtle warm maroon-gold edge vignette */}
          <div
            className="pointer-events-none absolute inset-0 border-4 border-[#4A1028]/15"
            aria-hidden="true"
          />

          {/* Floating Animated Boutique Pin Card */}
          <div className="pointer-events-none absolute top-5 left-5 z-10 flex items-center gap-3 border border-[#D9B26F]/60 bg-[#2A1018]/92 px-4 py-3 text-[#F8F3EC] shadow-xl backdrop-blur-md">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#D9B26F] text-[#2A1018]">
              <MapPin className="h-4 w-4" />
              <span className="absolute inset-0 animate-ping rounded-full bg-[#D9B26F]/55" />
            </span>
            <div>
              <span className="block text-[9px] font-bold tracking-[0.2em] text-[#F3DFB8] uppercase">
                {siteConfig.brand.name}
              </span>
              <span className="block text-[8px] tracking-[0.16em] text-[#F8F3EC]/75 uppercase">
                {siteConfig.brand.location}
              </span>
            </div>
          </div>

          <a
            href={siteConfig.contact.mapsUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="Map"
            className="group absolute right-4 bottom-4 z-10 inline-flex items-center gap-3 border border-[#D9B26F]/60 bg-[#FFFDF9]/95 px-5 py-3 text-[9px] font-semibold tracking-[0.18em] text-[#4A1028] uppercase shadow-lg backdrop-blur-md transition-colors hover:bg-[#4A1028] hover:text-[#FFFDF9]"
          >
            <span>{siteConfig.visit.mapLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D9B26F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
