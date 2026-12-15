"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { edits } from "@/config/showcase";
import { SectionHeading } from "./SectionHeading";

const ARCH_PATH =
  "M50 0 C53 10 60 14 68 20 C86 32 100 44 100 64 L100 160 L0 160 L0 64 C0 44 14 32 32 20 C40 14 47 10 50 0 Z";

function Finial() {
  return (
    <svg viewBox="0 0 20 34" className="mx-auto h-7 w-5" aria-hidden="true">
      <path d="M10 0 L12 6 L10 9 L8 6 Z" fill="#C9A45C" />
      <circle cx="10" cy="13" r="3.2" fill="#D9B26F" />
      <path d="M5 20 Q10 15 15 20 L13 26 L7 26 Z" fill="#C9A45C" />
      <rect x="9.2" y="26" width="1.6" height="8" fill="#C9A45C" />
    </svg>
  );
}

export function EditsArches({ onSelectInterest }: { onSelectInterest: (v: string) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(0);

  // On phones the arch nearest the centre of the swipe row lifts forward
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestD = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const n = c as HTMLElement;
          const d = Math.abs(n.offsetLeft + n.offsetWidth / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setFocus(best);
      });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const choose = (interest: string) => {
    onSelectInterest(interest);
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="collections" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading eyebrow={edits.eyebrow} title={edits.title} accent={edits.accent} aside={edits.aside} />
      </div>

      <div
        ref={scroller}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[19vw] pb-6 sm:px-10 lg:mx-auto lg:max-w-[1440px] lg:justify-between lg:gap-6 lg:overflow-visible lg:px-16"
        style={{ perspective: "1200px" }}
      >
        {edits.items.map((item, i) => {
          const lifted = focus === i;
          return (
            <motion.button
              key={item.label}
              type="button"
              onClick={() => choose(item.interest)}
              initial={{ opacity: 0, rotateX: 35, y: 60 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`${item.label} — enquire`}
              data-cursor="Enquire"
              className={`group relative w-[62vw] max-w-[260px] shrink-0 snap-center text-center transition-transform duration-500 [transform-style:preserve-3d] lg:w-auto lg:max-w-none lg:flex-1 lg:shrink lg:hover:-translate-y-3 ${
                lifted ? "max-lg:-translate-y-3 max-lg:scale-[1.03]" : "max-lg:scale-95 max-lg:opacity-80"
              }`}
            >
              <Finial />
              <div className="relative aspect-[10/16] w-full">
                <div className="gopuram-mask absolute inset-0 overflow-hidden bg-[#F3E9DC]">
                  <picture>
                    <source media="(max-width: 767px)" srcSet={item.sm} />
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ objectPosition: item.pos }}
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1018]/40 via-transparent to-transparent" />
                </div>
                {/* gold outline + glow */}
                <svg
                  viewBox="0 0 100 160"
                  preserveAspectRatio="none"
                  className={`pointer-events-none absolute inset-0 h-full w-full transition-[filter] duration-500 ${
                    lifted ? "max-lg:drop-shadow-[0_0_14px_rgba(217,178,111,0.7)]" : ""
                  } group-hover:drop-shadow-[0_0_14px_rgba(217,178,111,0.7)]`}
                  aria-hidden="true"
                >
                  <path d={ARCH_PATH} fill="none" stroke="#C9A45C" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-[#2A1A1C] uppercase">{item.label}</p>
              <p className="mt-1 text-[10px] tracking-[0.16em] text-[#A0784A] uppercase opacity-0 transition-opacity group-hover:opacity-100 max-lg:opacity-100">
                Tap to enquire
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* swipe dots (phones) */}
      <div className="mt-2 flex justify-center gap-2 lg:hidden" aria-hidden="true">
        {edits.items.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${focus === i ? "w-6 bg-[#7A1E3F]" : "w-1.5 bg-[#7A1E3F]/25"}`}
          />
        ))}
      </div>
    </section>
  );
}
