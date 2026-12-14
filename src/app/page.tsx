"use client";

import React, { useState } from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { KidsSection } from "@/components/KidsSection";
import { CraftSection } from "@/components/CraftSection";
import { VideosSection } from "@/components/VideosSection";
import { WhySection } from "@/components/WhySection";
import { MarqueeBand } from "@/components/MarqueeBand";
import { BulkSection } from "@/components/BulkSection";
import { ContactSection } from "@/components/ContactSection";
import { VisitSection } from "@/components/VisitSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedInterest, setSelectedInterest] = useState("");

  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <CollectionsSection onSelectInterest={setSelectedInterest} />
        <KidsSection onSelectInterest={setSelectedInterest} />
        <CraftSection />
        <VideosSection onSelectInterest={setSelectedInterest} />
        <WhySection />
        <MarqueeBand />
        <BulkSection onSelectInterest={setSelectedInterest} />
        <ContactSection
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
        />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
