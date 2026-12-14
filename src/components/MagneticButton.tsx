"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

interface MagneticButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
  strength?: number;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

export function MagneticButton({
  href,
  onClick,
  children,
  className = "",
  cursorLabel = "View",
  ariaLabel,
  strength = 0.26,
  target,
  rel,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const x = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now();
      setRipples((prev) => [
        ...prev,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 700);
    }
    onClick?.(e);
  };

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-3">
        {children}
      </span>
      <span
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        aria-hidden="true"
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            className="animate-ripple absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C995]/40"
            style={{ left: r.x, top: r.y }}
          />
        ))}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        style={{ x, y }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        className={`group relative inline-flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`group relative inline-flex items-center justify-center overflow-hidden transition-colors duration-300 ${className}`}
    >
      {content}
    </motion.button>
  );
}
