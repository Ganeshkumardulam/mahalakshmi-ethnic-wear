"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Instagram, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

interface ContactSectionProps {
  selectedInterest: string;
  onInterestChange: (interest: string) => void;
}

export function ContactSection({
  selectedInterest,
  onInterestChange,
}: ContactSectionProps) {
  const { reducedMotion } = usePerformanceTier();
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const t = window.setTimeout(() => setSubmitted(false), 3200);
    return () => window.clearTimeout(t);
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hi Mahalakshmi Ethnic Wear! I would love to enquire.",
      name.trim() && `Name: ${name.trim()}`,
      selectedInterest && `I'm interested in: ${selectedInterest}`,
      details.trim() && `A little more about my idea: ${details.trim()}`,
      phone.trim() && `My phone number: ${phone.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(
      `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="enquire"
      className="relative overflow-hidden bg-gradient-to-b from-[#4A1028] to-[#3B0C1F] px-6 py-24 text-[#F8F3EC] sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Left: Editorial Contact Info */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="pt-2"
        >
          <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#D9B26F] uppercase">
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.enquire.eyebrow}</span>
          </div>

          <h2 className="font-editorial mt-5 text-[clamp(2.8rem,5.2vw,4.7rem)] leading-[1.02] font-normal tracking-[-0.04em] text-[#FFFDF9]">
            {siteConfig.enquire.titleLine1}
            <br />
            <em className="gold-shimmer-text italic">
              {siteConfig.enquire.titleAccent}
            </em>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-[1.9] text-[#F8F3EC]/80">
            {siteConfig.enquire.lead}
          </p>

          <div className="mt-10 space-y-5">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="Chat"
              className="group flex items-center gap-4 border-b border-[#D9B26F]/25 pb-5 transition-colors hover:border-[#D9B26F]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B26F]/60 bg-[#2A1018]/60 text-[#F3DFB8] transition-colors group-hover:bg-[#D9B26F] group-hover:text-[#2A1018]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <small className="block text-[8px] font-semibold tracking-[0.2em] text-[#D9B26F] uppercase">
                  WHATSAPP US DIRECTLY
                </small>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#FFFDF9]">
                  {siteConfig.contact.whatsappDisplay}
                  <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="Follow"
              className="group flex items-center gap-4 border-b border-[#D9B26F]/25 pb-5 transition-colors hover:border-[#D9B26F]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B26F]/60 bg-[#2A1018]/60 text-[#F3DFB8] transition-colors group-hover:bg-[#D9B26F] group-hover:text-[#2A1018]">
                <Instagram className="h-4 w-4" />
              </span>
              <div>
                <small className="block text-[8px] font-semibold tracking-[0.2em] text-[#D9B26F] uppercase">
                  FOLLOW ALONG
                </small>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#FFFDF9]">
                  {siteConfig.contact.instagramHandle}
                  <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right: Floating-Label WhatsApp Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={reducedMotion ? undefined : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="border border-[#D9B26F]/35 bg-[#FFFDF9] p-7 text-[#242020] shadow-[0_28px_70px_rgba(18,5,10,0.42)] sm:p-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD2] pb-4 text-[9px] font-semibold tracking-[0.18em] uppercase">
            <span className="text-[#5C1A33]">
              {siteConfig.enquire.formHeadingLeft}
            </span>
            <span className="text-[#8B7E71]">
              {siteConfig.enquire.formHeadingRight}
            </span>
          </div>

          <div className="space-y-6">
            {/* Floating label: Your name */}
            <div className="relative">
              <input
                id="enquiry-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=" "
                autoComplete="name"
                className="peer w-full border-b border-[#D9CFC2] bg-transparent pt-5 pb-2.5 text-sm text-[#242020] outline-none transition-colors focus:border-[#5C1A33]"
              />
              <label
                htmlFor="enquiry-name"
                className="pointer-events-none absolute top-4 left-0 text-xs font-medium text-[#756C65] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.14em] peer-focus:text-[#5C1A33] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:uppercase"
              >
                Your name{" "}
                <span className="ml-1 text-[9px] font-normal tracking-[0.12em] text-[#9A8F83]">
                  OPTIONAL
                </span>
              </label>
            </div>

            {/* Dropdown: What are you looking for? */}
            <div className="relative">
              <label
                htmlFor="enquiry-interest"
                className="block text-[10px] font-semibold tracking-[0.14em] text-[#5C1A33] uppercase"
              >
                What are you looking for?{" "}
                <span className="ml-1 font-normal text-[#9A8F83]">
                  OPTIONAL
                </span>
              </label>
              <select
                id="enquiry-interest"
                name="interest"
                value={selectedInterest}
                onChange={(e) => onInterestChange(e.target.value)}
                className="mt-2 w-full cursor-pointer border-b border-[#D9CFC2] bg-transparent py-2.5 text-sm text-[#242020] outline-none transition-colors focus:border-[#5C1A33]"
              >
                <option value="">Choose whatever fits</option>
                {siteConfig.enquire.interests.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Floating label: Tell us a little more */}
            <div className="relative">
              <textarea
                id="enquiry-details"
                name="details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder=" "
                className="peer w-full resize-y border-b border-[#D9CFC2] bg-transparent pt-6 pb-2.5 text-sm text-[#242020] outline-none transition-colors focus:border-[#5C1A33]"
              />
              <label
                htmlFor="enquiry-details"
                className="pointer-events-none absolute top-4 left-0 text-xs font-medium text-[#756C65] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.14em] peer-focus:text-[#5C1A33] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:uppercase"
              >
                Tell us a little more (occasion, colours, ideas…){" "}
                <span className="ml-1 text-[9px] font-normal tracking-[0.12em] text-[#9A8F83]">
                  OPTIONAL
                </span>
              </label>
            </div>

            {/* Floating label: Phone */}
            <div className="relative">
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder=" "
                autoComplete="tel"
                className="peer w-full border-b border-[#D9CFC2] bg-transparent pt-5 pb-2.5 text-sm text-[#242020] outline-none transition-colors focus:border-[#5C1A33]"
              />
              <label
                htmlFor="enquiry-phone"
                className="pointer-events-none absolute top-4 left-0 text-xs font-medium text-[#756C65] transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.14em] peer-focus:text-[#5C1A33] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.14em] peer-[:not(:placeholder-shown)]:uppercase"
              >
                Your phone number{" "}
                <span className="ml-1 text-[9px] font-normal tracking-[0.12em] text-[#9A8F83]">
                  OPTIONAL
                </span>
              </label>
            </div>
          </div>

          <div className="mt-8">
            <MagneticButton
              type="submit"
              cursorLabel="Send"
              className="flex w-full justify-between bg-[#4A1028] px-6 py-4 text-[11px] font-semibold tracking-[0.15em] text-[#FFFDF9] uppercase shadow-[0_12px_30px_rgba(74,16,40,0.28)] hover:bg-[#5C1A33]"
            >
              <span>{siteConfig.enquire.submitLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9B26F]" />
            </MagneticButton>
          </div>

          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-4 flex items-center gap-2.5 border border-[#D9B26F]/55 bg-[#F8F3EC] px-4 py-3 text-xs font-medium text-[#4A1028]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4A1028] text-[#D9B26F]">
                  <Check className="h-3 w-3" />
                </span>
                <span>
                  Opening WhatsApp with your note ready to review and send!
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-4 text-[10px] leading-relaxed text-[#7D7267]">
            {siteConfig.enquire.note}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
