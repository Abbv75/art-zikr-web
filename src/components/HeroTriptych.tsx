"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import { WatchModel3D } from "@/components/DeviceModels3D";
import { SplitText } from "@/components/reactbits/SplitText";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { CountUp } from "@/components/reactbits/CountUp";
import { GradientBlinds } from "@/components/reactbits/GradientBlinds";

export function HeroTriptych() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile(768);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watchY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -56]), {
    stiffness: 120,
    damping: 24,
  });
  const starY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 44]), {
    stiffness: 120,
    damping: 24,
  });
  const copyY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -24]), {
    stiffness: 120,
    damping: 24,
  });

  const facts =
    lang === "ar"
      ? [
          { val: "35 يوماً", lbl: "مواقيت Aladhan دون اتصال" },
          { val: "160 ms", lbl: "كشف نقرة الإصبع" },
          { val: "33 / 33 / 33", lbl: "دورات تسبيح بالاهتزاز" },
          { val: "4 منصات", lbl: "Wear OS · watchOS · Android · iOS" },
        ]
      : lang === "en"
        ? [
            { val: "35 days", lbl: "Offline Aladhan cache" },
            { val: "160 ms", lbl: "Finger-tap impulse filter" },
            { val: "33 / 33 / 33", lbl: "Haptic Zikiri cycles" },
            { val: "4 platforms", lbl: "Wear OS · watchOS · Android · iOS" },
          ]
        : [
            { val: "35 jours", lbl: "Calendrier Aladhan hors-ligne" },
            { val: "160 ms", lbl: "Filtre d'impulsion du doigt" },
            { val: "33 / 33 / 33", lbl: "Cycles Zikiri haptiques" },
            { val: "4 plateformes", lbl: "Wear OS · watchOS · Android · iOS" },
          ];

  return (
    <section ref={heroRef} className="az-hero" aria-labelledby="hero-h">
      <GradientBlinds
        colors={["#fbfaf6", "#f2eee2", "#e8f0eb"]}
        angle={0.14}
        blindCount={20}
        spotlightRadius={0.52}
        noise={0.024}
        distortAmount={0.22}
      />

      <div
        className="wrap"
        style={{ display: "flex", flexDirection: "column", flex: 1 }}
      >
        <div className="az-hero__grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={isMobile ? undefined : { y: copyY }}
            className="az-hero__copy"
          >
            <div className="az-hero__ar" lang="ar">
              <ShinyText lang="ar" speed={6}>
                ۞ فَنُّ الذِّكْرِ · أَوْقَاتُ الصَّلَاةِ
              </ShinyText>
            </div>
            <h1 id="hero-h" className="az-hero__h1">
              <SplitText key={lang} text={t.hero.h1} />
            </h1>
            <p className="az-hero__lead">{t.hero.lead}</p>
            <div className="az-hero__actions">
              <a className="az-btn az-btn--gold az-btn--lg" href="#telecharger">
                {t.hero.cta}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 7h9M7.5 3l4 4-4 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                className="az-btn az-btn--ghost az-btn--lg"
                href={isMobile ? "#zikiri" : "#apercu"}
              >
                {isMobile ? t.nav.zikiri : t.nav.overview}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={isMobile ? undefined : { y: watchY }}
            className="az-hero__stage"
          >
            {/* Sacred Islamic 8-point Rub el Hizb star counter-drifting on scroll */}
            <motion.div
              className="az-compass-bg"
              style={{ y: starY }}
              animate={{ rotate: 360 }}
              transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 500 500" fill="none">
                <circle
                  cx="250"
                  cy="250"
                  r="236"
                  stroke="#C49732"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                <rect
                  x="110"
                  y="110"
                  width="280"
                  height="280"
                  stroke="#C49732"
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />
                <rect
                  x="110"
                  y="110"
                  width="280"
                  height="280"
                  transform="rotate(45 250 250)"
                  stroke="#C49732"
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="196"
                  stroke="#092418"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>

            <WatchModel3D
              mode="screenshot"
              shape="apple"
              activeCount={24}
              pauseLabel={t.hero.pauseLabel}
              allowSwitch
            />
          </motion.div>
        </div>

        <dl className="az-hero__facts">
          <div className="az-fact">
            <dt className="az-fact__val">
              <CountUp to={35} suffix={lang === "ar" ? " يوماً" : lang === "en" ? " days" : " jours"} />
            </dt>
            <dd className="az-fact__lbl" style={{ margin: 0 }}>{facts[0].lbl}</dd>
          </div>
          <div className="az-fact">
            <dt className="az-fact__val">
              <CountUp to={160} suffix=" ms" />
            </dt>
            <dd className="az-fact__lbl" style={{ margin: 0 }}>{facts[1].lbl}</dd>
          </div>
          <div className="az-fact">
            <dt className="az-fact__val">33 / 33 / 33</dt>
            <dd className="az-fact__lbl" style={{ margin: 0 }}>{facts[2].lbl}</dd>
          </div>
          <div className="az-fact">
            <dt className="az-fact__val">
              <CountUp to={4} suffix={lang === "ar" ? " منصات" : lang === "en" ? " platforms" : " plateformes"} />
            </dt>
            <dd className="az-fact__lbl" style={{ margin: 0 }}>{facts[3].lbl}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
