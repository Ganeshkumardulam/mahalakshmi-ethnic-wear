"use client";

import React, { useState } from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { GoldTicker } from "@/components/GoldTicker";
import { EditsArches } from "@/components/EditsArches";
import { LookCoverflow } from "@/components/LookCoverflow";
import { ColourFan } from "@/components/ColourFan";
import { KidsSection } from "@/components/KidsSection";
import { ReelArc } from "@/components/ReelArc";
import { FilmWall } from "@/components/FilmWall";
import { CraftSection } from "@/components/CraftSection";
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
        <GoldTicker />
        <EditsArches onSelectInterest={setSelectedInterest} />
        <LookCoverflow onSelectInterest={setSelectedInterest} />
        <ColourFan />
        <KidsSection onSelectInterest={setSelectedInterest} />
        <ReelArc />
        <FilmWall />
        <CraftSection />
        <WhySection />
        <MarqueeBand />
        <BulkSection onSelectInterest={setSelectedInterest} />
        <ContactSection selectedInterest={selectedInterest} onInterestChange={setSelectedInterest} />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
