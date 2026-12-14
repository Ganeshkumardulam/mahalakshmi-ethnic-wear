"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

export function CustomCursor() {
  const { reducedMotion, isTouchDevice, ready } = usePerformanceTier();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [expanded, setExpanded] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!ready || reducedMotion || isTouchDevice) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button, video"
      ) as HTMLElement | null;

      if (target) {
        const customLabel =
          target.getAttribute("data-cursor") ||
          (target.tagName === "VIDEO" ? "Play" : "View");
        setLabel(customLabel);
        setExpanded(true);
      } else {
        setLabel("");
        setExpanded(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [ready, reducedMotion, isTouchDevice, visible, cursorX, cursorY]);

  if (!ready || reducedMotion || isTouchDevice) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer antique gold ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: expanded ? 70 : 30,
          height: expanded ? 70 : 30,
          opacity: visible ? 1 : 0,
          backgroundColor: expanded
            ? "rgba(201, 164, 92, 0.16)"
            : "rgba(201, 164, 92, 0)",
          borderColor: expanded
            ? "rgba(230, 201, 149, 0.9)"
            : "rgba(201, 164, 92, 0.72)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {expanded && label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-[9px] font-semibold tracking-[0.2em] text-[#F8F3EA] uppercase drop-shadow-sm"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Inner gold pin dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !expanded ? 1 : 0,
          scale: expanded ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="h-1.5 w-1.5 rounded-full bg-[#E6C995]"
      />
    </div>
  );
}
