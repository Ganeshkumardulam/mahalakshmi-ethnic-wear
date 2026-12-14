"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
});

const SLIDE_INTERVAL_MS = 7000;

export function Hero() {
  const { allowWebGL, reducedMotion, isTouchDevice, saveData, ready } =
    usePerformanceTier();
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const slides = siteConfig.hero.slides;
  const currentSlide = slides[activeSlide];

  // Defer Hero video hydration slightly so crisp WebP poster paints first (fast LCP on mobile)
  useEffect(() => {
    if (!ready || reducedMotion || saveData) return;
    const t = window.setTimeout(() => setVideoReady(true), isTouchDevice ? 300 : 100);
    return () => window.clearTimeout(t);
  }, [ready, reducedMotion, saveData, isTouchDevice]);

  // Auto-rotating 01/04 hero showcase slider
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, slides.length]);

  // Ensure active slide video plays smoothly on change
  useEffect(() => {
    if (!videoReady || !videoRef.current || reducedMotion) return;
    videoRef.current.load();
    videoRef.current.play().catch(() => {});
  }, [activeSlide, videoReady, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || isTouchDevice || e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#2A1018] pt-28 pb-16 text-[#F8F3EC] lg:items-center lg:pt-32 lg:pb-20"
    >
      {/* Layer 1: Instant poster paint + single lightweight active 720p muted video */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={
          reducedMotion || isTouchDevice
            ? undefined
            : {
                transform: `translate3d(${parallax.x * -12}px, ${parallax.y * -10}px, 0) scale(1.04)`,
                transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }
        }
      >
        {/* Ambient blurred fill on desktop ultra-wide only */}
        <img
          src={currentSlide.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-35 blur-2xl lg:block"
        />

        {/* Instant LCP Poster Image */}
        <img
          src={currentSlide.poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          style={{ objectPosition: currentSlide.objectPosition }}
          className="h-full w-full object-cover lg:ml-auto lg:w-[62%]"
        />

        {/* Single active lightweight muted video mounted after first paint */}
        {videoReady && !reducedMotion && !saveData && (
          <video
            key={currentSlide.id}
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            poster={currentSlide.poster}
            aria-hidden="true"
            style={{ objectPosition: currentSlide.objectPosition }}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 lg:left-auto lg:w-[62%]"
          >
            <source src={currentSlide.heroVideo} type="video/mp4" />
          </video>
        )}

        {/* Dark maroon editorial gradient overlays for contrast & seamless edge melt */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #2A1018 0%, rgba(42,16,24,0.92) 34%, rgba(74,16,40,0.58) 58%, rgba(42,16,24,0.18) 85%, rgba(42,16,24,0.38) 100%), linear-gradient(0deg, rgba(42,16,24,0.88) 0%, rgba(42,16,24,0.22) 45%, rgba(42,16,24,0.5) 100%)",
          }}
        />
      </div>

      {/* Layer 2: 3D WebGL Flowing Silk & Gold Particles (desktop) or light CSS fallback */}
      {allowWebGL ? (
        <HeroScene3D pointer={pointerRef} />
      ) : (
        !reducedMotion &&
        !saveData && (
          <div
            className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
            aria-hidden="true"
          >
            {[
              { top: "18%", left: "14%", delay: "0s", dur: "7s" },
              { top: "32%", left: "78%", delay: "1.2s", dur: "8.5s" },
              { top: "62%", left: "24%", delay: "2.1s", dur: "6.8s" },
            ].map((mote, i) => (
              <span
                key={i}
                className="animate-float-mote absolute h-1.5 w-1.5 rounded-full bg-[#E6C995]"
                style={
                  {
                    top: mote.top,
                    left: mote.left,
                    "--mote-delay": mote.delay,
                    "--mote-duration": mote.dur,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )
      )}

      {/* Layer 3: Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div
          className="max-w-2xl"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(${parallax.x * 7}px, ${parallax.y * 5}px, 0)`,
            transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-[#E6C995] uppercase"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block h-[1px] w-8 origin-left bg-[#E6C995]"
            />
            <span>{siteConfig.hero.eyebrow}</span>
          </motion.div>

          {/* Masked Line-by-Line Headline Reveal */}
          <h1 className="font-editorial mt-5 text-[clamp(2.9rem,7.2vw,6.4rem)] leading-[0.98] font-normal tracking-[-0.04em] text-[#FFFDF9]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {siteConfig.hero.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.em
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.95,
                  delay: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="gold-shimmer-text block italic pr-2"
              >
                {siteConfig.hero.headlineAccent}
              </motion.em>
            </span>
          </h1>

          {/* Hero Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 max-w-lg text-sm leading-[1.85] text-[#F6EEE5]/88 sm:text-[15px]"
          >
            {siteConfig.hero.copy}
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
          >
            <MagneticButton
              href={siteConfig.hero.primaryCta.href}
              cursorLabel="Explore"
              className="bg-[#F8F3EA] px-6 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4A1025] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.28)] hover:bg-[#E6C995]"
            >
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#651C35] transition-transform duration-300 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={siteConfig.hero.secondaryCta.href}
              cursorLabel="Enquire"
              strength={0.18}
              className="border-b border-[#E6C995]/55 pb-2 text-[11px] font-medium tracking-[0.1em] text-[#FFFDF9] hover:border-[#E6C995] hover:text-[#E6C995]"
            >
              <span>{siteConfig.hero.secondaryCta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E6C995] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Controls: 01/04 Interactive Slider Index + Boutique Note + Scroll Cue */}
      <div className="pointer-events-none absolute right-0 bottom-6 left-0 z-10 mx-auto flex max-w-[1440px] items-end justify-between px-6 sm:bottom-8 sm:px-10 lg:px-16">
        {/* Slide Counter 01 / 04 */}
        <div className="pointer-events-auto flex items-center gap-4">
          <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.16em] text-[#F2E4D0]">
            <AnimatePresence mode="wait">
              <motion.span
                key={slides[activeSlide].id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="w-5 tabular-nums text-[#E6C995]"
              >
                {slides[activeSlide].id}
              </motion.span>
            </AnimatePresence>

            {/* Thin interactive progress indicators */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show slide ${s.id}: ${s.title}`}
                  onClick={() => setActiveSlide(idx)}
                  data-cursor="View"
                  className="group relative py-2"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 ${
                      idx === activeSlide
                        ? "w-10 bg-[#E6C995]"
                        : "w-4 bg-[#F8F3EA]/30 group-hover:bg-[#E6C995]/70"
                    }`}
                  />
                </button>
              ))}
            </div>

            <span className="tabular-nums opacity-70">0{slides.length}</span>
          </div>

          <a
            href="#videos"
            data-cursor="Play"
            className="hidden items-center gap-2 border border-[#C9A45C]/35 bg-[#24141A]/55 px-3 py-1.5 text-[9px] tracking-[0.14em] text-[#F2E4D0] uppercase backdrop-blur-md transition-colors hover:border-[#E6C995] hover:text-[#E6C995] sm:inline-flex"
          >
            <Play className="h-2.5 w-2.5 fill-[#E6C995] text-[#E6C995]" />
            <span>{slides[activeSlide].title}</span>
          </a>
        </div>

        {/* Right Side: Boutique Note & Scroll Indicator */}
        <div className="flex items-center gap-8">
          <div className="hidden items-center gap-3 text-[8px] tracking-[0.2em] text-[#F4DFBF]/90 uppercase md:flex">
            <span
              className="inline-block animate-spin text-xl leading-none text-[#C9A45C]"
              style={{ animationDuration: "14s" }}
              aria-hidden="true"
            >
              ✳
            </span>
            <span className="leading-[1.6]">
              {siteConfig.hero.sideNoteTop}
              <br />
              {siteConfig.hero.sideNoteBottom}
            </span>
          </div>

          <a
            href="#collections"
            data-cursor="Scroll"
            aria-label="Scroll to featured collections"
            className="pointer-events-auto hidden items-center gap-3 text-[#F2E4D0] transition-colors hover:text-[#E6C995] sm:flex"
          >
            <span className="text-[8px] tracking-[0.22em] uppercase">
              {siteConfig.hero.scrollCue}
            </span>
            <span className="relative h-9 w-[1px] overflow-hidden bg-[#E7D4B1]/40">
              <span className="animate-scroll-line absolute top-0 left-0 h-4 w-full bg-[#E6C995]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
