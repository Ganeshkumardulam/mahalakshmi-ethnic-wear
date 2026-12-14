"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <>
      <footer className="relative bg-[#2A1018] px-6 pt-16 pb-9 text-[#F8F3EC] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 gap-10 border-b border-[#D9B26F]/20 pb-12 md:grid-cols-[1.2fr_1fr_1fr] md:items-start">
            {/* Brand + Tagline */}
            <div>
              <a
                href="#home"
                className="group inline-flex items-center gap-3.5"
              >
                <div className="h-12 w-12 overflow-hidden rounded-full border border-[#D9B26F]/80">
                  <img
                    src={siteConfig.brand.logo}
                    alt="Mahalakshmi Ethnic Wear Logo"
                    width={48}
                    height={48}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-12"
                  />
                </div>
                <div>
                  <span className="block text-xs font-bold tracking-[0.2em] text-[#FFFDF9]">
                    {siteConfig.brand.name}
                  </span>
                  <span className="mt-0.5 block text-[8px] font-medium tracking-[0.3em] text-[#D9B26F]">
                    {siteConfig.brand.subName}
                  </span>
                </div>
              </a>

              <p className="font-editorial mt-5 text-lg italic leading-relaxed text-[#E9D8BE]">
                {siteConfig.footer.taglineLine1}
                <br />
                {siteConfig.footer.taglineLine2}
              </p>
            </div>

            {/* Quick Links */}
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-3 text-[11px] tracking-[0.14em] uppercase">
              <a href="#collections" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Collections
              </a>
              <a href="#kids" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Kidswear
              </a>
              <a href="#videos" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Our videos
              </a>
              <a href="#about" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Our story
              </a>
              <a href="#enquire" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Contact
              </a>
              <a href="#visit" className="text-[#E9D8BE]/85 transition-colors hover:text-[#D9B26F]">
                Visit us
              </a>
            </nav>

            {/* Social + Back to Top Ring */}
            <div className="flex flex-col items-start justify-between gap-6 md:items-end">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 border border-[#D9B26F]/35 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#F3DFB8] uppercase transition-colors hover:border-[#D9B26F] hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-2 border border-[#D9B26F]/35 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#F3DFB8] uppercase transition-colors hover:border-[#D9B26F] hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Find us on Google Maps"
                  className="inline-flex items-center gap-2 border border-[#D9B26F]/35 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#F3DFB8] uppercase transition-colors hover:border-[#D9B26F] hover:bg-[#D9B26F] hover:text-[#2A1018]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Find us</span>
                </a>
              </div>

              {/* Back to Top with Live Scroll Progress Ring */}
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="Top"
                aria-label="Back to top"
                className="group relative flex items-center gap-3 text-[9px] font-semibold tracking-[0.2em] text-[#D9B26F] uppercase"
              >
                <span>Back to top</span>
                <span className="relative flex h-12 w-12 items-center justify-center">
                  <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                    <circle
                      cx="24"
                      cy="24"
                      r={radius}
                      fill="none"
                      stroke="rgba(217,178,111,0.22)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r={radius}
                      fill="none"
                      stroke="#D9B26F"
                      strokeWidth="2"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <ArrowUp className="absolute h-4 w-4 text-[#F3DFB8] transition-transform duration-300 group-hover:-translate-y-1" />
                </span>
              </button>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-3 text-[9px] tracking-[0.2em] text-[#BDA892] uppercase sm:flex-row sm:items-center">
            <small>© 2026 {siteConfig.footer.copyright}</small>
            <small>{siteConfig.brand.location}</small>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button with Pulse & Tooltip */}
      <div className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6">
        <span className="pointer-events-none translate-x-2 rounded-full border border-[#D9B26F]/50 bg-[#2A1018]/95 px-3.5 py-2 text-[10px] font-medium tracking-[0.06em] text-[#F3DFB8] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          Chat with your Boutique Akka
        </span>
        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor="Chat"
          aria-label="Chat with your Boutique Akka on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#FFFDF9]/75 bg-[#25D366] text-white shadow-[0_10px_28px_rgba(23,75,44,0.42)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
        >
          <span
            className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366]/35"
            style={{ animationDuration: "2.8s" }}
            aria-hidden="true"
          />
          <svg viewBox="0 0 24 24" className="relative z-10 h-7 w-7" aria-hidden="true">
            <path
              fill="currentColor"
              d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.5 0 .12 5.38.12 12c0 2.12.56 4.19 1.63 6.01L0 24l6.16-1.62A11.9 11.9 0 0 0 12.12 24c6.62 0 12-5.38 12-12 0-3.2-1.25-6.22-3.6-8.52ZM12.12 21.98a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.66.96.98-3.57-.23-.37A9.9 9.9 0 1 1 12.12 22Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.47.13-.62.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.15 4.56.72.31 1.28.5 1.72.64.72.23 1.37.2 1.9.12.58-.09 1.8-.74 2.05-1.45.25-.72.25-1.33.17-1.46-.07-.12-.27-.2-.57-.35Z"
            />
          </svg>
        </a>
      </div>
    </>
  );
}
