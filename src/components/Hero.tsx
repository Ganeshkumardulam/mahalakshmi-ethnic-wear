"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { useInView } from "@/hooks/useInView";
import { MagneticButton } from "./MagneticButton";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), { ssr: false });

const FALLBACK_SLIDE_MS = 7000;

export function Hero() {
  const { webglTier, reducedMotion, isTouchDevice, saveData, ready } = usePerformanceTier();
  const [active, setActive] = useState(0);
  const [videoOn, setVideoOn] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0, y: 0 });
  const { ref: sectionRef, inView } = useInView<HTMLElement>("0px");
  const slides = siteConfig.hero.slides;
  const slide = slides[active];
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setIsDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Paint the poster first (fast first paint on 4G), then start the short loop video
  useEffect(() => {
    if (!ready || reducedMotion || saveData) return;
    const t = window.setTimeout(() => setVideoOn(true), 400);
    return () => window.clearTimeout(t);
  }, [ready, reducedMotion, saveData]);

  // When video is off (data saver / reduced motion) rotate posters on a timer
  useEffect(() => {
    if (videoOn || reducedMotion) return;
    const t = window.setInterval(() => setActive((p) => (p + 1) % slides.length), FALLBACK_SLIDE_MS);
    return () => window.clearInterval(t);
  }, [videoOn, reducedMotion, slides.length]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
    setTilt({ x: nx, y: ny });
  };

  const media = (cls: string, style?: React.CSSProperties) => (
    <AnimatePresence initial={false}>
      <motion.div
        key={slide.id}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cls}
        style={style}
      >
        <img
          src={slide.poster}
          alt=""
          aria-hidden="true"
          fetchPriority={active === 0 ? "high" : "auto"}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: slide.objectPosition }}
        />
        {videoOn && inView && (
          <video
            src={slide.heroVideo}
            muted
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
            onEnded={() => setActive((p) => (p + 1) % slides.length)}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: slide.objectPosition }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] w-full items-end overflow-hidden bg-[#2A1018] text-[#F8F3EC] lg:items-center"
    >
      {/* ── MOBILE: full-bleed portrait reel (the videos are 9:16, so they fill a phone perfectly) ── */}
      <div className="absolute inset-0 lg:hidden">
        {!isDesktop && media("absolute inset-0")}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(42,16,24,0.6) 0%, rgba(42,16,24,0) 18%, rgba(42,16,24,0.15) 30%, rgba(42,16,24,0.78) 48%, rgba(42,16,24,0.94) 66%, #2A1018 100%)",
          }}
        />
      </div>

      {/* ── DESKTOP: velvet backdrop + reel framed in a 3D temple arch ── */}
      <div className="absolute inset-0 hidden lg:block">
        <img
          src={slide.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-3xl"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 70% 45%, rgba(92,26,51,0.35) 0%, rgba(42,16,24,0.92) 60%, #2A1018 100%)",
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute top-1/2 right-[6%] z-[3] hidden h-[78vh] max-h-[760px] aspect-[9/14] -translate-y-[46%] lg:block xl:right-[9%]"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative h-full w-full transition-transform duration-500 ease-out [transform-style:preserve-3d]"
          style={{
            transform: reducedMotion
              ? undefined
              : `rotateY(${tilt.x * -9}deg) rotateX(${tilt.y * 6}deg)`,
          }}
        >
          {/* gold arch frame sitting slightly in front of the video */}
          <div className="arch-clip absolute inset-0 overflow-hidden shadow-[0_40px_90px_rgba(0,0,0,0.55)]">
            {isDesktop && media("absolute inset-0")}
          </div>
          <div
            className="arch-clip absolute -inset-3 border border-[#D9B26F]/60"
            style={{ transform: "translateZ(40px)" }}
          />
          <div
            className="absolute -top-10 left-1/2 h-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent to-[#D9B26F]"
            style={{ transform: "translateZ(40px)" }}
          />
          <span
            className="absolute -top-14 left-1/2 -translate-x-1/2 text-xl text-[#D9B26F]"
            style={{ transform: "translateZ(40px)" }}
          >
            ◆
          </span>
          <div
            className="absolute -bottom-6 -left-10 rounded-full border border-[#D9B26F]/40 bg-[#2A1018]/80 px-4 py-2 text-[10px] tracking-[0.2em] text-[#F3DFB8] uppercase backdrop-blur-md"
            style={{ transform: "translateZ(80px)" }}
          >
            {slide.label}
          </div>
        </div>
      </div>

      {/* ── WebGL silk + gold zari dust (now on phones too, in a lighter mode) ── */}
      {ready && webglTier !== "off" && (
        <HeroScene3D
          pointer={pointerRef}
          lite={webglTier === "lite"}
          active={inView}
          autoDrift={isTouchDevice}
        />
      )}

      {/* ── Copy ── */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-28 pb-24 sm:px-10 lg:px-16 lg:pb-16">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D9B26F]/40 bg-[#2A1018]/45 px-3 py-1.5 text-[9px] font-semibold tracking-[0.22em] text-[#E6C995] uppercase backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9B26F]" />
            Sarees · Maggam · Kidswear · Custom
          </motion.div>

          <h1 className="font-editorial mt-5 text-[clamp(2.8rem,11vw,6.2rem)] leading-[0.98] tracking-[-0.035em] text-[#FFFDF9] [text-shadow:0_4px_30px_rgba(0,0,0,0.35)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {siteConfig.hero.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.em
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="gold-shimmer-text block pr-2 italic"
              >
                {siteConfig.hero.headlineAccent}
              </motion.em>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-5 max-w-md text-[14px] leading-[1.75] text-[#F6EEE5]/90 sm:text-[15px]"
          >
            {siteConfig.hero.copy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#looks"
              cursorLabel="Look"
              className="rounded-full bg-[#7A1E3F] px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-[#FFFDF9] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.3)] hover:bg-[#8E2A4C]"
            >
              <span>Try the look</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFFDF9] text-[#7A1E3F]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </MagneticButton>
            <MagneticButton
              href="#collections"
              cursorLabel="Explore"
              strength={0.2}
              className="rounded-full bg-[#FFFDF9] px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-[#4A1028] uppercase hover:bg-[#F3DFB8]"
            >
              <span>Explore edits</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </MagneticButton>
          </motion.div>

          {/* Slide progress — tap to jump */}
          <div className="mt-9 flex items-center gap-3" role="tablist" aria-label="Hero reels">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show ${s.title}`}
                onClick={() => setActive(i)}
                className="py-3"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-500 ${
                    i === active ? "w-10 bg-[#E6C995]" : "w-5 bg-white/35"
                  }`}
                />
              </button>
            ))}
            <AnimatePresence mode="wait">
              <motion.span
                key={slide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="ml-2 text-[10px] tracking-[0.16em] text-[#F3DFB8]/90 uppercase"
              >
                {slide.title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
