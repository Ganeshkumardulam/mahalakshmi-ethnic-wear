"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { filmWall } from "@/config/showcase";
import { useInView } from "@/hooks/useInView";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

const film = siteConfig.hero.slides.find((s) => s.id === "03")!; // "Meet your Boutique Akka"

function Column({ imgs, dir }: { imgs: { src: string; sm: string }[]; dir: "up" | "down" }) {
  const list = [...imgs, ...imgs];
  return (
    <div className="relative hidden h-[640px] w-[170px] overflow-hidden lg:block xl:w-[200px]">
      <div className={`flex flex-col gap-4 ${dir === "up" ? "animate-col-up" : "animate-col-down"}`}>
        {list.map((im, i) => (
          <img key={i} src={im.sm} alt="" loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md" />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

function Row({ imgs, dir }: { imgs: { src: string; sm: string }[]; dir: "left" | "right" }) {
  const list = [...imgs, ...imgs];
  return (
    <div className="relative overflow-hidden lg:hidden">
      <div className={`flex w-max gap-3 ${dir === "left" ? "animate-row-left" : "animate-row-right"}`}>
        {list.map((im, i) => (
          <img key={i} src={im.sm} alt="" loading="lazy" decoding="async" className="aspect-[3/4] w-[28vw] max-w-[140px] rounded-xl object-cover shadow-sm" />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}

export function FilmWall() {
  const { reducedMotion, saveData } = usePerformanceTier();
  const { ref, inView } = useInView<HTMLElement>("100px");
  const [sound, setSound] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleSound = () => {
    const v = videoRef.current;
    const next = !sound;
    setSound(next);
    if (v) {
      v.muted = !next;
      if (next) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    }
  };

  const showVideo = inView && !saveData && !reducedMotion;

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 text-center sm:px-10 lg:px-16">
        <p className="flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-[#8A6A3A] uppercase">
          <span className="h-px w-7 bg-current opacity-70" /> {siteConfig.about.eyebrow}
        </p>
        <h2 className="font-editorial mt-3 text-[clamp(2.3rem,9vw,4.4rem)] leading-[1.02] tracking-[-0.03em] text-[#1E1416]">
          {siteConfig.about.titleBefore} <em className="text-gradient-wine italic">{siteConfig.about.titleAccent}</em>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-[#6E625B]">{siteConfig.about.copy}</p>
      </div>

      <div className="mt-10 flex flex-col gap-4 lg:hidden">
        <Row imgs={filmWall.left} dir="left" />
      </div>

      <div className="mx-auto mt-6 flex max-w-[1200px] items-center justify-center gap-6 px-6 lg:mt-12 lg:gap-10">
        <Column imgs={filmWall.left} dir="up" />

        <motion.div
          initial={{ opacity: 0, rotateX: 18, y: 40 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
          className="relative w-full max-w-[340px] p-3"
        >
          {/* gold corner brackets */}
          {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
            <span key={c} className={`absolute h-7 w-7 border-[#C9A45C] ${c}`} />
          ))}
          <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#2A1018] shadow-[0_30px_70px_rgba(74,16,40,0.3)] ring-1 ring-[#D9B26F]/50">
            <img src={film.poster} alt="Your Boutique Akka inside Mahalakshmi Ethnic Wear" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            {(showVideo || sound) && (
              <video
                ref={videoRef}
                src={sound ? film.video : film.heroVideo}
                muted={!sound}
                autoPlay
                loop={!sound}
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <button
              type="button"
              onClick={toggleSound}
              className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur"
            >
              {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              {sound ? "Sound on" : "Hear Akka"}
            </button>
          </div>
        </motion.div>

        <Column imgs={filmWall.right} dir="down" />
      </div>

      <div className="mt-4 flex flex-col gap-4 lg:hidden">
        <Row imgs={filmWall.right} dir="right" />
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={siteConfig.about.cta.href}
          className="inline-flex items-center gap-3 rounded-full bg-[#7A1E3F] px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_12px_28px_rgba(122,30,63,0.3)] transition hover:bg-[#8E2A4C]"
        >
          {siteConfig.about.cta.label}
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#7A1E3F]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
