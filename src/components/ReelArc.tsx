"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, Pause, Play, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { useInView } from "@/hooks/useInView";
import { enquiryText, whatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

const reels = siteConfig.videos.items.map((r) => {
  const slide = siteConfig.hero.slides.find((s) => s.video === r.video);
  return { ...r, loop: slide?.heroVideo ?? r.video };
});

// Repeat the reels so the arc looks full on wide screens
const ring = [...reels, ...reels];
const AUTO_MS = 7000;

export function ReelArc() {
  const { reducedMotion, saveData } = usePerformanceTier();
  const { ref, inView } = useInView<HTMLElement>("0px");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [open, setOpen] = useState<(typeof reels)[number] | null>(null);
  const [w, setW] = useState(1200);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const on = () => setW(window.innerWidth);
    on();
    window.addEventListener("resize", on, { passive: true });
    return () => window.removeEventListener("resize", on);
  }, []);

  const n = ring.length;
  const go = useCallback((d: number) => setIndex((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    if (!playing || !inView || open || reducedMotion) return;
    const t = window.setTimeout(() => go(1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [playing, inView, open, reducedMotion, index, go]);

  const mobile = w < 768;
  const cardW = mobile ? Math.min(w * 0.56, 240) : 230;
  const step = mobile ? 34 : 24; // degrees between cards
  const radius = (cardW * 1.08) / (2 * Math.tan((step * Math.PI) / 360));

  return (
    <section id="videos" ref={ref} className="relative overflow-hidden bg-[#FBF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="THE BOUTIQUE AKKA REELS"
          title="Made to"
          accent="move."
          aside={
            <div className="flex flex-col gap-4 md:items-end">
              <span>Real outfits, filmed the way they are worn. Tap the centre reel to watch it full screen with sound.</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous reel" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A1028]/20 bg-white text-[#4A1028]">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause reels" : "Play reels"} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1416] text-white">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next reel" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A1028]/20 bg-white text-[#4A1028]">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          }
        />
      </div>

      {/* ── 3D curved reel arc ── */}
      <div
        className="relative mt-10 h-[min(112vw,470px)] touch-pan-y select-none sm:h-[500px]"
        style={{ perspective: mobile ? "1000px" : "1600px" }}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
          style={{ transform: `translate(-50%, -50%) translateZ(${-radius}px)` }}
        >
          {ring.map((reel, i) => {
            let off = i - index;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const a = Math.abs(off);
            const center = off === 0;
            const show = a <= (mobile ? 2 : 4);
            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: cardW,
                  aspectRatio: "9 / 16",
                  transform: `translate(-50%, -50%) rotateY(${off * step}deg) translateZ(${radius}px) scale(${center ? 1.08 : 1})`,
                  opacity: show ? 1 - a * 0.16 : 0,
                  pointerEvents: show ? "auto" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => (center ? setOpen(reel) : go(off))}
                  aria-label={center ? `Watch ${reel.title} full screen` : `Show ${reel.title}`}
                  data-cursor={center ? "Play" : "View"}
                  className={`relative h-full w-full overflow-hidden rounded-[20px] bg-[#2A1018] text-left shadow-[0_24px_50px_rgba(30,10,16,0.35)] ${
                    center ? "ring-2 ring-[#D9B26F]" : ""
                  }`}
                >
                  <img src={reel.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  {center && inView && playing && !saveData && !reducedMotion && (
                    <video
                      key={reel.loop}
                      src={reel.loop}
                      muted
                      playsInline
                      autoPlay
                      loop
                      preload="auto"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[9px] tracking-[0.16em] text-white uppercase backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9B26F]" /> Reel {reel.id}
                  </div>
                  {center && (
                    <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#4A1028] shadow-xl">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[9px] tracking-[0.18em] text-[#E6C995] uppercase">{reel.tag.split("/")[1]?.trim()}</p>
                    <p className="font-editorial mt-1 text-lg leading-tight text-white">{reel.title}</p>
                    {center && (
                      <span className="mt-3 block h-[2px] w-full overflow-hidden rounded bg-white/25">
                        <motion.span
                          key={`${index}-${playing}`}
                          className="block h-full bg-[#D9B26F]"
                          initial={{ width: "0%" }}
                          animate={{ width: playing && inView ? "100%" : "0%" }}
                          transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                        />
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Full-screen player with sound ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-0 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, rotateX: 12 }}
              animate={{ scale: 1, rotateX: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full max-h-[100svh] w-full max-w-[min(100vw,calc(100svh*9/16))] overflow-hidden bg-black sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={mobile ? open.video : open.videoHd}
                poster={open.poster}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close video"
                className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur"
              >
                <X className="h-5 w-5" />
              </button>
              <a
                href={whatsappLink(enquiryText(open.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-20 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#7A1E3F] px-5 py-3 text-[11px] font-semibold tracking-[0.1em] whitespace-nowrap text-white uppercase shadow-xl"
              >
                <MessageCircle className="h-4 w-4" /> Ask about this outfit
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
