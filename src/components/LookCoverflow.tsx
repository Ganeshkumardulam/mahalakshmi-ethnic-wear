"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle, Plus } from "lucide-react";
import { looks } from "@/config/showcase";
import { enquiryText, whatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

export function LookCoverflow({ onSelectInterest }: { onSelectInterest: (v: string) => void }) {
  const items = looks.items;
  const n = items.length;
  const [index, setIndex] = useState(0);
  const [w, setW] = useState(1200);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    const on = () => setW(window.innerWidth);
    on();
    window.addEventListener("resize", on, { passive: true });
    return () => window.removeEventListener("resize", on);
  }, []);

  const go = useCallback((d: number) => setIndex((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("looks");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const mobile = w < 768;
  const spread = mobile ? Math.min(w * 0.42, 190) : Math.min(w * 0.17, 250);
  const current = items[index];

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    drag.current = null;
  };

  return (
    <section id="looks" className="relative overflow-hidden bg-[#FBF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading eyebrow={looks.eyebrow} title={looks.title} accent={looks.accent} aside={looks.copy} />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_360px]">
          {/* ── 3D cover-flow stage ── */}
          <div>
            <div
              className="relative mx-auto h-[min(118vw,560px)] touch-pan-y select-none sm:h-[600px]"
              style={{ perspective: mobile ? "900px" : "1400px" }}
              onPointerDown={onDown}
              onPointerUp={onUp}
              onPointerCancel={() => (drag.current = null)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Styled looks"
            >
              {/* soft floor shadow */}
              <div className="absolute bottom-0 left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-[50%] bg-[#4A1028]/15 blur-2xl" />
              {items.map((item, i) => {
                let off = i - index;
                if (off > n / 2) off -= n;
                if (off < -n / 2) off += n;
                const a = Math.abs(off);
                const visible = a <= (mobile ? 1 : 2);
                return (
                  <button
                    key={item.name}
                    type="button"
                    tabIndex={off === 0 ? 0 : -1}
                    aria-hidden={off !== 0}
                    onClick={() => off !== 0 && go(off)}
                    className="absolute top-0 left-1/2 h-full aspect-[9/16] origin-bottom transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
                    style={{
                      transform: `translateX(-50%) translateX(${off * spread}px) translateZ(${-a * (mobile ? 140 : 180)}px) rotateY(${off * (mobile ? -32 : -24)}deg)`,
                      opacity: visible ? (a === 0 ? 1 : a === 1 ? 0.75 : 0.4) : 0,
                      filter: a === 0 ? "none" : `blur(${a * 1.5}px) saturate(0.85)`,
                      zIndex: 10 - a,
                      pointerEvents: visible ? "auto" : "none",
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#EADFD2] shadow-[0_30px_60px_rgba(74,16,40,0.28)]">
                      <picture>
                        <source media="(max-width: 767px)" srcSet={item.sm} />
                        <img
                          src={item.src}
                          alt={item.name}
                          draggable={false}
                          loading={a <= 1 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover"
                          style={{ objectPosition: item.pos }}
                        />
                      </picture>
                      {off === 0 && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1018]/85 to-transparent p-5 pt-16 text-left">
                          <p className="text-[9px] tracking-[0.22em] text-[#E6C995] uppercase">
                            Look {String(i + 1).padStart(2, "0")}
                          </p>
                          <p className="font-editorial mt-1 text-xl text-white">{item.name}</p>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous look"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4A1028]/20 bg-white text-[#4A1028] shadow-sm transition hover:bg-[#4A1028] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <p className="text-[11px] tracking-[0.12em] text-[#6E625B]" aria-live="polite">
                <span className="font-semibold text-[#4A1028]">{index + 1}</span> of {n} · {current.name}
              </p>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next look"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4A1028]/20 bg-white text-[#4A1028] shadow-sm transition hover:bg-[#4A1028] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] tracking-[0.18em] text-[#A0784A] uppercase">Swipe or drag</p>
          </div>

          {/* ── "In this look" panel ── */}
          <div className="rounded-[22px] border border-[#E9DCCB] bg-white p-5 shadow-[0_20px_50px_rgba(74,16,40,0.08)] sm:p-6">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#8A6A3A] uppercase">In this look</p>
            <AnimatePresence mode="wait">
              <motion.ul
                key={current.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="mt-4 divide-y divide-[#F0E6DA]"
              >
                {current.pieces.map((p) => (
                  <li key={p.kind + p.name} className="flex items-center gap-4 py-3">
                    <img
                      src={p.thumb}
                      alt=""
                      loading="lazy"
                      className="h-14 w-11 shrink-0 rounded-lg object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="text-[9px] tracking-[0.2em] text-[#A0784A] uppercase">Mahalakshmi · {p.kind}</p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-[#2A1A1C]">{p.name}</p>
                    </div>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            <div className="mt-4 rounded-2xl bg-[#FBF7F2] p-4">
              <p className="text-[12.5px] leading-relaxed text-[#6E625B]">
                Like this look? Every piece is made to order — in your size, colour and design.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href={whatsappLink(enquiryText(current.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#7A1E3F] px-5 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_rgba(122,30,63,0.3)] transition hover:bg-[#8E2A4C]"
              >
                <MessageCircle className="h-4 w-4" /> Ask about this look
              </a>
              <button
                type="button"
                onClick={() => {
                  onSelectInterest(current.interest);
                  document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-2 rounded-full border border-[#4A1028]/20 px-5 py-3 text-[11px] font-semibold tracking-[0.12em] text-[#4A1028] uppercase transition hover:bg-[#4A1028] hover:text-white"
              >
                <Plus className="h-4 w-4" /> Add to my enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
