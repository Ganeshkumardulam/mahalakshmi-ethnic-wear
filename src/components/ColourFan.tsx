"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, RotateCcw } from "lucide-react";
import { colours } from "@/config/showcase";
import { enquiryText, whatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

type Item = (typeof colours.items)[number];

function ColourCard({
  item,
  baseTransform,
  flipped,
  onFlip,
}: {
  item: Item;
  baseTransform: string;
  flipped: boolean;
  onFlip: () => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pressed, setPressed] = useState(false);
  const label = item.title.replace("\n", " ");

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
  };

  return (
    <div
      className="relative aspect-[3/5] w-[60vw] max-w-[260px] shrink-0 snap-center lg:w-[220px] xl:w-[240px]"
      style={{ perspective: "1000px", transform: baseTransform, transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)" }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${label} — tap to flip`}
        data-cursor="Flip"
        onPointerMove={onMove}
        onPointerLeave={() => {
          setTilt({ x: 0, y: 0 });
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onClick={onFlip}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onFlip())}
        className="relative h-full w-full cursor-pointer [transform-style:preserve-3d]"
        style={{
          transform: `rotateY(${(flipped ? 180 : 0) + tilt.x * 12}deg) rotateX(${tilt.y * -10}deg) scale(${pressed ? 0.96 : 1})`,
          transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* front */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[26px] shadow-[0_26px_50px_rgba(30,10,16,0.28)] [backface-visibility:hidden]"
          style={{ background: item.bg }}
        >
          <p
            className="absolute inset-x-0 top-5 px-4 text-center text-[clamp(2.4rem,12vw,3.3rem)] leading-[0.86] font-extrabold tracking-[-0.03em] whitespace-pre-line lg:text-[3.1rem]"
            style={{ color: item.ink, fontFamily: "'DM Sans', Arial Narrow, sans-serif", fontStretch: "condensed" }}
          >
            {item.title}
          </p>
          <div className="arch-clip absolute inset-x-5 bottom-5 top-[34%] overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.25)]">
            <picture>
              <source media="(max-width: 767px)" srcSet={item.sm} />
              <img
                src={item.src}
                alt={label}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
                style={{ objectPosition: item.pos }}
              />
            </picture>
          </div>
          <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1416] text-lg text-white shadow-lg">
            +
          </span>
          {/* glossy light sweep following the tilt */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
            style={{
              background: `radial-gradient(circle at ${50 + tilt.x * 40}% ${30 + tilt.y * 30}%, rgba(255,255,255,0.55), transparent 55%)`,
            }}
          />
        </div>

        {/* back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[26px] p-6 text-center shadow-[0_26px_50px_rgba(30,10,16,0.28)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ background: item.bg, color: item.ink }}
        >
          <p className="text-[10px] tracking-[0.24em] uppercase opacity-80">You picked</p>
          <p className="font-editorial text-3xl leading-tight">{label}</p>
          <p className="text-[13px] leading-relaxed opacity-85">
            We can make this shade as a saree, kurta set or kidswear — in your size and design.
          </p>
          <a
            href={whatsappLink(enquiryText(`${label} colour`))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#1E1416] uppercase"
          >
            <MessageCircle className="h-4 w-4" /> Ask Akka
          </a>
          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.18em] uppercase opacity-70">
            <RotateCcw className="h-3 w-3" /> Tap to flip back
          </span>
        </div>
      </div>
    </div>
  );
}

export function ColourFan() {
  const scroller = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [rel, setRel] = useState<number[]>(colours.items.map(() => 0));
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Phones: cards rotate in 3D according to their distance from the centre while you swipe
  useEffect(() => {
    const el = scroller.current;
    if (!el || desktop) return;
    let raf = 0;
    const update = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      setRel(
        Array.from(el.children).map((c) => {
          const n = c as HTMLElement;
          return Math.max(-1.5, Math.min(1.5, (n.offsetLeft + n.offsetWidth / 2 - mid) / n.offsetWidth));
        })
      );
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [desktop]);

  const n = colours.items.length;
  const mid = (n - 1) / 2;

  return (
    <section id="womens-wear" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading eyebrow={colours.eyebrow} title={colours.title} accent={colours.accent} aside={colours.hint} />
      </div>

      <motion.div
        ref={scroller}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[20vw] pt-6 pb-14 lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 lg:pt-10"
      >
        {colours.items.map((item, i) => {
          const d = i - mid;
          const base = desktop
            ? `translateY(${d * d * 10}px) rotate(${d * 5}deg) translateX(${-d * 8}px)`
            : `perspective(900px) rotateY(${rel[i] * -22}deg) translateZ(${-Math.abs(rel[i]) * 50}px) translateY(${Math.abs(rel[i]) * 16}px)`;
          return (
            <ColourCard
              key={item.title}
              item={item}
              baseTransform={base}
              flipped={flipped === i}
              onFlip={() => setFlipped((p) => (p === i ? null : i))}
            />
          );
        })}
      </motion.div>
    </section>
  );
}
