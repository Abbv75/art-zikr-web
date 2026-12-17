"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroTriptych } from "@/components/HeroTriptych";
import { InteractiveWatchDemo } from "@/components/InteractiveWatchDemo";
import {
  ZikiriSection,
  WatchesSection,
  DownloadSection,
  FaqSection,
  FooterClosing,
} from "@/components/Sections";
import { ContactOnboardingModal } from "@/components/ContactOnboardingModal";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="top">
        <HeroTriptych />
        <InteractiveWatchDemo />
        <ZikiriSection />
        <WatchesSection />
        <DownloadSection />
        <FaqSection onOpenContact={() => setContactOpen(true)} />
      </main>
      <FooterClosing onOpenContact={() => setContactOpen(true)} />
      <ContactOnboardingModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </MotionConfig>
  );
}
