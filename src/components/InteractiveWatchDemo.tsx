"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import { WatchModel3D } from "@/components/DeviceModels3D";
import { GoldDustCanvas } from "@/components/reactbits/GoldDustCanvas";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { SpotlightPanel } from "@/components/reactbits/SpotlightPanel";
import { ParallaxLayer, ScrollReveal } from "@/components/ScrollChoreography";

const ZIKR_PHRASES = [
  { latin: "SubhanAllah", ar: "سُبْحَانَ اللهِ" },
  { latin: "Alhamdulillah", ar: "الْحَمْدُ لِلَّهِ" },
  { latin: "Allahu Akbar", ar: "اللهُ أَكْبَرُ" },
];

export function InteractiveWatchDemo() {
  const { t } = useLanguage();
  const isMobile = useIsMobile(768);
  const [watchType, setWatchType] = useState<"galaxy" | "apple">("galaxy");
  const [tab, setTab] = useState<"prayer" | "zikr" | "wake">("zikr");
  const [count, setCount] = useState<number>(12);
  const [phraseIdx, setPhraseIdx] = useState<number>(0);
  const [sensitivity, setSensitivity] = useState<number>(72);
  const [sessions, setSessions] = useState<
    { label: string; count: number; id: number }[]
  >([
    { label: "SubhanAllah · سُبْحَانَ اللهِ", count: 33, id: 1 },
    { label: "Alhamdulillah · الْحَمْدُ لِلَّهِ", count: 33, id: 2 },
  ]);

  const handleTap = () => {
    if (count + 1 >= 33) {
      const completed = ZIKR_PHRASES[phraseIdx];
      setSessions((prev) => [
        { label: `${completed.latin} · ${completed.ar}`, count: 33, id: Date.now() },
        ...prev.slice(0, 2),
      ]);
      setCount(0);
      setPhraseIdx((prev) => (prev + 1) % ZIKR_PHRASES.length);
    } else {
      setCount((c) => c + 1);
    }
  };

  const handleReset = () => {
    setCount(0);
    setPhraseIdx(0);
  };

  if (isMobile) {
    return null;
  }

  return (
    <section
      className="az-sec az-sec--forest az-bg-emerald az-desktop-only"
      id="apercu"
      aria-labelledby="apercu-h"
      style={{ overflow: "hidden" }}
    >
      <GoldDustCanvas density={58} darkSurface connectLines />
      <div className="wrap">
        <ScrollReveal>
          <div className="az-sec-head">
            <div>
              <div className="az-islamic-divider" lang="ar">
                <ShinyText lang="ar" darkSurface speed={5.5}>
                  ذِكْرُ الله
                </ShinyText>
              </div>
              <h2 id="apercu-h" className="az-h2">
                {t.demo.h2} <span className="accent">{t.demo.h2Muted}</span>
              </h2>
            </div>
            <p className="az-lead">{t.demo.lead}</p>
          </div>
        </ScrollReveal>

        <div className="az-lab">
          <ParallaxLayer offsetY={24} className="az-lab__watch">
            <WatchModel3D
              mode="live"
              shape={watchType}
              activeCount={count}
              prayerName={
                tab === "wake"
                  ? t.demo.wakeTitle
                  : tab === "prayer"
                    ? t.demo.nextPrayerName
                    : ZIKR_PHRASES[phraseIdx].latin
              }
              prayerTime={tab === "wake" ? "+20m" : t.demo.nextPrayerTime}
              pauseLabel={t.hero.pauseLabel}
              darkControls
            />
            <div
              className="az-3d-bar az-3d-bar--dark"
              role="group"
              aria-label="Watch hardware"
            >
              <button
                type="button"
                aria-pressed={watchType === "galaxy"}
                onClick={() => setWatchType("galaxy")}
              >
                {t.demo.watchGalaxy}
              </button>
              <button
                type="button"
                aria-pressed={watchType === "apple"}
                onClick={() => setWatchType("apple")}
              >
                {t.demo.watchApple}
              </button>
            </div>
          </ParallaxLayer>

          <SpotlightPanel
            className="az-lab__console"
            spotlightColor="rgba(223, 192, 108, 0.14)"
          >
            <div className="az-tabs" role="group" aria-label="Watch screen">
              {(["prayer", "zikr", "wake"] as const).map((key) => {
                const label =
                  key === "prayer"
                    ? t.demo.tabPrayer
                    : key === "zikr"
                      ? t.demo.tabZikr
                      : t.demo.tabWake;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={tab === key}
                    onClick={() => setTab(key)}
                  >
                    {tab === key && (
                      <motion.span
                        layoutId="az-lab-tab"
                        className="az-tabs__pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="az-lang__text">{label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {tab === "zikr" && (
                <motion.div
                  key="lab-zikr"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  style={{ display: "grid", gap: "22px" }}
                >
                  <div className="az-counter-row">
                    <div className="az-phrase-group">
                      <span className="az-phrase-ar" lang="ar">
                        <ShinyText lang="ar" darkSurface speed={4.5}>
                          {ZIKR_PHRASES[phraseIdx].ar}
                        </ShinyText>
                      </span>
                      <span className="az-phrase">
                        {ZIKR_PHRASES[phraseIdx].latin}
                      </span>
                    </div>
                    <motion.span
                      key={count}
                      initial={{ opacity: 0.6 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.15 }}
                      className="az-counter-big"
                    >
                      {count}
                      <span style={{ fontSize: "20px", opacity: 0.6 }}>
                        {" "}
                        / 33
                      </span>
                    </motion.span>
                  </div>

                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="az-btn az-btn--gold"
                      onClick={handleTap}
                    >
                      {t.demo.tapButton}
                    </button>
                    <button
                      type="button"
                      className="az-btn az-btn--ghost-dark"
                      onClick={handleReset}
                    >
                      {t.demo.resetButton}
                    </button>
                  </div>

                  <div className="az-slider">
                    <label htmlFor="sens-range">
                      <span>{t.demo.sensitivityLabel}</span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--gold-bright)",
                        }}
                      >
                        {sensitivity}%
                      </span>
                    </label>
                    <input
                      id="sens-range"
                      type="range"
                      min={1}
                      max={100}
                      value={sensitivity}
                      onChange={(e) => setSensitivity(Number(e.target.value))}
                    />
                  </div>
                </motion.div>
              )}

              {tab === "prayer" && (
                <motion.div
                  key="lab-prayer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  style={{ display: "grid", gap: "14px" }}
                >
                  <span className="az-phrase-ar" lang="ar">
                    الظُّهْر · 12:47
                  </span>
                  <span className="az-phrase">
                    {t.demo.nextPrayerName} · {t.demo.nextPrayerTime}
                  </span>
                  <p className="az-lead" style={{ fontSize: "15.5px" }}>
                    {t.demo.cityLabel} — {t.demo.countdownPrefix} (
                    {t.demo.syncStatus})
                  </p>
                </motion.div>
              )}

              {tab === "wake" && (
                <motion.div
                  key="lab-wake"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  style={{ display: "grid", gap: "14px" }}
                >
                  <span className="az-phrase-ar" lang="ar">
                    مُنَبِّهُ الفَجْرِ
                  </span>
                  <span className="az-phrase">{t.demo.wakeTitle}</span>
                  <p className="az-lead" style={{ fontSize: "15.5px" }}>
                    {t.demo.wakeDesc} ({t.demo.wakeOffset})
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="az-sync-feed">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "var(--ink-on-dark-muted)",
                  marginBottom: "4px",
                }}
              >
                <span>{t.demo.sessionsTitle}</span>
                <span>{t.demo.syncStatus}</span>
              </div>
              <AnimatePresence initial={false}>
                {sessions.map((s) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="az-sync-item"
                    key={s.id}
                  >
                    <strong>{s.label}</strong>
                    <span>{s.count} / 33</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </SpotlightPanel>
        </div>
      </div>
    </section>
  );
}
