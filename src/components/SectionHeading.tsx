"use client";

import React from "react";
import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  aside,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  aside?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const center = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className={`flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] uppercase ${
            dark ? "text-[#E6C995]" : "text-[#8A6A3A]"
          } ${center ? "justify-center" : ""}`}
        >
          <span className="inline-block h-px w-7 bg-current opacity-70" />
          {eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`font-editorial mt-3 text-[clamp(2.2rem,8vw,4.4rem)] leading-[1.02] tracking-[-0.03em] ${
            dark ? "text-[#FFFDF9]" : "text-[#1E1416]"
          }`}
        >
          {title} <em className={dark ? "gold-shimmer-text italic" : "text-gradient-wine italic"}>{accent}</em>
        </motion.h2>
      </div>
      {aside && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`max-w-xs text-[13.5px] leading-relaxed ${dark ? "text-[#F3E7D7]/80" : "text-[#6E625B]"} ${
            center ? "" : "md:text-right"
          }`}
        >
          {aside}
        </motion.div>
      )}
    </div>
  );
}
