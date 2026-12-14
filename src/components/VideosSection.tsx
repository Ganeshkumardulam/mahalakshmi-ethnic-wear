"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface VideosSectionProps {
  onSelectInterest?: (interest: string) => void;
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function ReelCard({
  item,
  index,
  onOpen,
}: {
  item: (typeof siteConfig.videos.items)[number];
  index: number;
  onOpen: () => void;
}) {
  const { reducedMotion } = usePerformanceTier();
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  // Pause off-screen previews automatically
  useEffect(() => {
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid || !("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    if (!reducedMotion && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.article
      ref={cardRef}
      initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex w-[76vw] shrink-0 snap-center flex-col overflow-hidden border border-[#D9B26F]/30 bg-[var(--paper)] shadow-[0_18px_46px_rgba(42,16,24,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(74,16,40,0.22)] sm:w-[44vw] md:w-auto"
    >
      {/* 9:16 Vertical Video Preview Stage */}
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Play"
        aria-label={`Play reel: ${item.title}`}
        className="relative aspect-[9/16] w-full overflow-hidden bg-[#2A1018] text-left focus-visible:outline-[#D9B26F]"
      >
        <img
          src={item.poster}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
            hovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
          }`}
        />

        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={item.poster}
          aria-hidden="true"
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={item.video} type="video/mp4" />
        </video>

        {/* Subtle gradient & hover rim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1018]/80 via-transparent to-[#2A1018]/20" />

        {/* Gold Circular Play Button */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F3DFB8]/70 bg-[#D9B26F]/92 text-[#2A1018] shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </span>
        </div>

        <span className="absolute top-3.5 left-3.5 border border-[#D9B26F]/40 bg-[#2A1018]/70 px-2.5 py-1 text-[8px] font-medium tracking-[0.18em] text-[#F3DFB8] uppercase backdrop-blur-md">
          {hovered ? "Previewing" : "HD Reel"}
        </span>
      </button>

      {/* Caption */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="text-[8px] font-semibold tracking-[0.18em] text-[#8B6740] uppercase">
            {item.tag}
          </span>
          <h3 className="font-editorial mt-2 text-xl leading-snug text-[#4A1028]">
            {item.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[#5C1A33] uppercase transition-colors hover:text-[#D9B26F]"
        >
          <span>Watch reel</span>
          <Play className="h-3 w-3 fill-current" />
        </button>
      </div>
    </motion.article>
  );
}

export function VideosSection({ onSelectInterest }: VideosSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const reels = siteConfig.videos.items;
  const activeReel = activeIndex !== null ? reels[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const stepReel = useCallback(
    (dir: number) => {
      if (activeIndex === null) return;
      const next = (activeIndex + dir + reels.length) % reels.length;
      setActiveIndex(next);
      setIsPlaying(true);
      setCurrentTime(0);
    },
    [activeIndex, reels.length]
  );

  // Keyboard & scroll lock for modal
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepReel(1);
      else if (e.key === "ArrowLeft") stepReel(-1);
      else if (e.key === " ") {
        e.preventDefault();
        const vid = modalVideoRef.current;
        if (!vid) return;
        if (vid.paused) {
          vid.play().catch(() => {});
          setIsPlaying(true);
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, closeLightbox, stepReel]);

  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid || activeIndex === null) return;
    vid.currentTime = 0;
    vid.muted = isMuted;
    vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [activeIndex, isMuted]);

  const togglePlay = () => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (modalVideoRef.current) {
      modalVideoRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const toggleFullscreen = async () => {
    const container = modalContainerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      await container.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const scrollCarousel = (dir: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * 320,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-[var(--cream)] px-6 py-24 text-[var(--ink)] transition-colors duration-500 sm:px-10 md:py-32 lg:px-14"
    >
      {/* Header */}
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
        <div className="flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
          <span className="h-[1px] w-7 bg-current" />
          <span>{siteConfig.videos.eyebrow}</span>
        </div>

        <h2 className="font-editorial mt-4 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.04em]">
          {siteConfig.videos.titleLine1}
          <br />
          <em className="italic text-[#5C1A33]">
            {siteConfig.videos.titleAccent}
          </em>
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-xs leading-[1.85] text-[var(--muted)] sm:text-sm">
          {siteConfig.videos.copy}
        </p>

        {/* Mobile/Tablet Carousel Arrows */}
        <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Previous video reel"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B26F]/60 bg-[#FFFDF9] text-[#4A1028]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Next video reel"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B26F]/60 bg-[#FFFDF9] text-[#4A1028]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carousel on mobile/tablet, 4-col showcase on desktop */}
      <div
        ref={trackRef}
        className="mx-auto flex max-w-[1360px] snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((item, idx) => (
          <ReelCard
            key={item.id}
            item={item}
            index={idx}
            onOpen={() => {
              setActiveIndex(idx);
              setIsPlaying(true);
            }}
          />
        ))}
      </div>

      {/* Cinematic Custom Video Lightbox Modal */}
      <AnimatePresence>
        {activeReel && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Video player: ${activeReel.title}`}
            onClick={closeLightbox}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#2A1018]/90 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              ref={modalContainerRef}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-[460px] flex-col overflow-hidden border border-[#D9B26F]/45 bg-[#1B0B11] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              {/* Top Modal Header */}
              <div className="flex items-center justify-between border-b border-[#D9B26F]/20 px-4 py-3 text-[#F8F3EC]">
                <div>
                  <span className="block text-[8px] font-semibold tracking-[0.2em] text-[#D9B26F] uppercase">
                    {activeReel.tag}
                  </span>
                  <h3 className="font-editorial text-base text-[#FFFDF9]">
                    {activeReel.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close video modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B26F]/40 text-[#F3DFB8] transition-colors hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 9:16 Video Player */}
              <div className="relative aspect-[9/16] max-h-[68svh] w-full bg-black">
                <video
                  ref={modalVideoRef}
                  src={activeReel.video}
                  poster={activeReel.poster}
                  playsInline
                  loop
                  onClick={togglePlay}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                  className="h-full w-full cursor-pointer object-contain"
                />

                {/* Prev/Next Reel Chevrons */}
                <button
                  type="button"
                  onClick={() => stepReel(-1)}
                  aria-label="Previous reel"
                  className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D9B26F]/40 bg-[#2A1018]/70 text-[#F3DFB8] backdrop-blur-md transition-colors hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepReel(1)}
                  aria-label="Next reel"
                  className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D9B26F]/40 bg-[#2A1018]/70 text-[#F3DFB8] backdrop-blur-md transition-colors hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Custom Player Controls Bar */}
              <div className="space-y-3 bg-[#2A1018] px-4 py-3.5 text-[#F8F3EC]">
                {/* Seek Bar */}
                <div className="flex items-center gap-3">
                  <span className="w-9 text-[10px] tabular-nums text-[#F3DFB8]">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Seek video timeline"
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-[#D9B26F]/25 accent-[#D9B26F]"
                  />
                  <span className="w-9 text-right text-[10px] tabular-nums text-[#F8F3EC]/70">
                    {formatTime(duration)}
                  </span>
                </div>

                {/* Action Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9B26F] text-[#2A1018] transition-transform hover:scale-105"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B26F]/40 text-[#F3DFB8] transition-colors hover:border-[#D9B26F]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B26F]/40 text-[#F3DFB8] transition-colors hover:border-[#D9B26F]"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="h-4 w-4" />
                      ) : (
                        <Maximize2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href="#enquire"
                    onClick={() => {
                      onSelectInterest?.(activeReel.interest);
                      closeLightbox();
                    }}
                    className="inline-flex items-center gap-1.5 border border-[#D9B26F]/55 px-3.5 py-2 text-[9px] font-semibold tracking-[0.14em] text-[#F3DFB8] uppercase transition-colors hover:bg-[#D9B26F] hover:text-[#2A1018]"
                  >
                    <span>Enquire this look</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
