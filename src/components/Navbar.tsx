"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [eveningMode, setEveningMode] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = !eveningMode;
    setEveningMode(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "evening");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  const marqueeItems = [
    ...siteConfig.announcement,
    ...siteConfig.announcement,
    ...siteConfig.announcement,
    ...siteConfig.announcement,
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Announcement Marquee Strip */}
      <div
        className={`overflow-hidden bg-[#4A1028] text-[#F3DFB8] transition-all duration-300 ${
          scrolled ? "h-0 opacity-0" : "h-8 opacity-100"
        }`}
        aria-label="Boutique highlights"
      >
        <div className="animate-marquee-slow flex h-8 w-max items-center whitespace-nowrap">
          {marqueeItems.map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-5 px-5 text-[9px] font-medium tracking-[0.22em] uppercase"
            >
              <span>{text}</span>
              <span
                className="inline-block h-1 w-1 rounded-full bg-[#D9B26F]"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>

      {/* Sticky Glassmorphism Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-[#D9B26F]/30 bg-[#2A1018]/95 py-2.5 shadow-[0_14px_40px_rgba(20,8,12,0.38)] lg:bg-[#2A1018]/86 lg:backdrop-blur-xl"
            : "border-b border-[#F8F3EC]/12 bg-[#2A1018]/75 py-4 lg:bg-[#2A1018]/35 lg:backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Brand Logo with Shine & Rotate on Hover */}
          <a
            href="#home"
            data-cursor="Home"
            aria-label="Mahalakshmi Ethnic Wear home"
            className="group flex items-center gap-3.5 focus-visible:outline-[#D9B26F]"
          >
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-[#D9B26F]/80 bg-[#1B0D12] shadow-[0_4px_18px_rgba(217,178,111,0.24)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-12 sm:h-12 sm:w-12">
              <img
                src={siteConfig.brand.logo}
                alt="Mahalakshmi Ethnic Wear Logo"
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#F8F3EC] sm:text-xs">
                {siteConfig.brand.name}
              </span>
              <span className="mt-0.5 text-[7.5px] font-medium tracking-[0.32em] text-[#D9B26F]">
                {siteConfig.brand.subName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-8"
            aria-label="Main navigation"
          >
            {siteConfig.nav.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="View"
                className="group relative py-1 text-[11px] font-medium tracking-[0.08em] text-[#F8F3EC]/88 transition-colors duration-200 hover:text-[#F3DFB8]"
              >
                <span>{item.label}</span>
                <span
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-right scale-x-0 bg-gradient-to-r from-[#D9B26F] to-[#F3DFB8] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ))}

            {/* Optional Evening / Day Accent Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={eveningMode ? "Switch to Ivory Silk theme" : "Switch to Evening Plum theme"}
              title={eveningMode ? "Ivory Silk mode" : "Evening Plum mode"}
              data-cursor="Theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9B26F]/40 bg-[#4A1028]/50 text-[#F3DFB8] transition-colors hover:border-[#D9B26F] hover:bg-[#5C1A33]"
            >
              {eveningMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <MagneticButton
              href={siteConfig.nav.cta.href}
              cursorLabel="Chat"
              className="border border-[#D9B26F]/65 bg-[#5C1A33]/90 px-5 py-2.5 text-[10px] font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-[0_6px_22px_rgba(74,16,40,0.38)] hover:border-[#F3DFB8] hover:bg-[#4A1028]"
            >
              <span>{siteConfig.nav.cta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D9B26F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={eveningMode ? "Switch to Ivory Silk theme" : "Switch to Evening Plum theme"}
              className="flex h-10 w-10 items-center justify-center border border-[#D9B26F]/50 bg-[#4A1028]/60 text-[#F3DFB8]"
            >
              {eveningMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center border border-[#D9B26F]/60 bg-[#4A1028]/70 text-[#F8F3EC] transition-colors hover:border-[#F3DFB8]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#2A1018] px-7 pt-28 pb-10 text-[#F8F3EC] lg:hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(circle at 80% 18%, rgba(92,26,51,0.58) 0%, transparent 60%)",
              }}
            />

            <nav
              className="relative z-10 flex flex-col gap-3"
              aria-label="Mobile navigation"
            >
              {siteConfig.nav.links.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + index * 0.055, duration: 0.4 }}
                  className="font-editorial flex items-center justify-between border-b border-[#D9B26F]/20 py-3.5 text-3xl text-[#F8F3EC] transition-colors hover:text-[#F3DFB8]"
                >
                  <span>{item.label}</span>
                  <span className="text-sm font-sans text-[#D9B26F]">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="relative z-10 space-y-5"
            >
              <a
                href={siteConfig.nav.cta.href}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-[#D9B26F] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#2A1018] uppercase"
              >
                <span>{siteConfig.nav.cta.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-[#D9B26F]/90 uppercase">
                <span>{siteConfig.brand.tagline}</span>
                <span>{siteConfig.contact.whatsappDisplay}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
