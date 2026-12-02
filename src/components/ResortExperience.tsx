"use client";

import { useState, useCallback } from "react";
import SmoothScrollProvider from "./SmoothScrollProvider";
import CustomCursor from "./CustomCursor";
import MobileScrollSpotlight from "./MobileScrollSpotlight";
import CinematicIntro from "./CinematicIntro";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AccommodationsSection from "./AccommodationsSection";
import AdventuresSection from "./AdventuresSection";
import AmenitiesSection from "./AmenitiesSection";
import GallerySection from "./GallerySection";
import AttractionsSection from "./AttractionsSection";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import FloatingActionDock from "./FloatingActionDock";

export default function ResortExperience() {
  const [introFinished, setIntroFinished] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <MobileScrollSpotlight />
      <CinematicIntro onComplete={handleIntroComplete} />
      <Navbar />
      <main>
        <HeroSection introFinished={introFinished} />
        <AccommodationsSection />
        <AdventuresSection />
        <AmenitiesSection />
        <GallerySection />
        <AttractionsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActionDock />
    </SmoothScrollProvider>
  );
}
