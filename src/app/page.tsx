"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ScrollChoreography";
import { HeroTriptych } from "@/components/HeroTriptych";
import { InteractiveWatchDemo } from "@/components/InteractiveWatchDemo";
import {
  ZikiriSection,
  WatchesSection,
  DownloadSection,
  FaqSection,
  FooterClosing,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <ScrollProgressBar />
      <main id="top">
        <HeroTriptych />
        <InteractiveWatchDemo />
        <ZikiriSection />
        <WatchesSection />
        <DownloadSection />
        <FaqSection />
      </main>
      <FooterClosing />
    </MotionConfig>
  );
}
