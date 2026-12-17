"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneModel3D } from "@/components/DeviceModels3D";
import { LiveSensorGraph } from "@/components/LiveSensorGraph";
import { SpotlightPanel } from "@/components/reactbits/SpotlightPanel";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { WavesCanvas } from "@/components/reactbits/WavesCanvas";
import { GoldDustCanvas } from "@/components/reactbits/GoldDustCanvas";
import { ParallaxLayer, ScrollReveal } from "@/components/ScrollChoreography";
import { ContactOnboardingInline } from "@/components/ContactOnboardingSection";

export function ZikiriSection() {
  const { t } = useLanguage();
  const metrics = ["160 ms", "1–100%", "33/33/33", "Offline"];

  return (
    <section
      className="az-sec az-bg-light"
      id="zikiri"
      aria-labelledby="zikiri-h"
    >
      <WavesCanvas
        lineColor="rgba(196, 151, 50, 0.22)"
        accentLineColor="rgba(9, 36, 24, 0.08)"
        waveAmpX={24}
        waveAmpY={12}
        yGap={36}
      />
      <div className="wrap">
        <ScrollReveal>
          <div className="az-sec-head">
            <div>
              <div className="az-islamic-divider" lang="ar">
                تَسْبِيح
              </div>
              <h2 id="zikiri-h" className="az-h2">
                {t.zikiri.h2} <span className="accent">{t.zikiri.h2Muted}</span>
              </h2>
            </div>
            <p className="az-lead">{t.zikiri.lead}</p>
          </div>
        </ScrollReveal>

        <div className="az-sensor-grid">
          <ParallaxLayer offsetY={22}>
            <LiveSensorGraph />
          </ParallaxLayer>

          <div className="az-spec-list">
            {t.zikiri.cards.map((card, idx) => (
              <ScrollReveal key={card.title} delay={idx * 0.06} y={16}>
                <div className="az-spec-row">
                  <span className="az-spec-row__num">{metrics[idx]}</span>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WatchesSection() {
  const { t } = useLanguage();

  return (
    <section
      className="az-sec az-bg-sand"
      id="montres"
      aria-labelledby="montres-h"
    >
      <WavesCanvas
        lineColor="rgba(196, 151, 50, 0.28)"
        accentLineColor="rgba(133, 95, 16, 0.14)"
        waveSpeedX={0.015}
        waveSpeedY={0.01}
        waveAmpX={34}
        waveAmpY={18}
        yGap={28}
      />
      <div className="wrap">
        <ScrollReveal>
          <div className="az-sec-head">
            <div>
              <div className="az-islamic-divider" lang="ar">
                مَوَاقِيتُ الصَّلَاةِ
              </div>
              <h2 id="montres-h" className="az-h2">
                {t.watches.h2} <span className="accent">{t.watches.h2Muted}</span>
              </h2>
            </div>
            <p className="az-lead">{t.watches.lead}</p>
          </div>
        </ScrollReveal>

        <ParallaxLayer offsetY={28} scaleRange={[0.96, 1.02]} className="az-phones-stage">
          <PhoneModel3D pauseLabel={t.hero.pauseLabel} />
        </ParallaxLayer>

        <div className="az-pillars">
          {t.watches.features.map((feat, idx) => (
            <ScrollReveal key={feat.title} delay={idx * 0.08} y={18}>
              <div className="az-pillar">
                <h3>{feat.title}</h3>
                <p>{feat.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DownloadSection() {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const adbCmd = "adb install -r art-zikr-watch-v1.0.0.apk";

  const handleCopyAdb = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(adbCmd).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const extra =
    lang === "ar"
      ? {
          phoneSpecs: ["الأذان 35 يوماً", "القرآن والصيام", "مزامنة الساعة"],
          watchSpecs: ["نقر الإصبع ≤160ms", "بطاقات الساعة", "منبّه +20 دقيقة"],
          phoneReq: "Android 8.0+ · com.prayerwatch.app",
          watchReq: "Wear OS 3.0+ · Galaxy Watch 4–7",
          steps: [
            {
              title: "تثبيت على الهاتف",
              desc: "افتح ملف art-zikr-phone-v1.0.0.apk مباشرة على هاتف Android وفعّل التثبيت.",
            },
            {
              title: "تثبيت على الساعة",
              desc: "فعّل تصحيح ADB اللاسلكي على Galaxy Watch ثم نفّذ أمر التثبيت.",
              adb: true,
            },
            {
              title: "مزامنة تلقائية",
              desc: "افتح التطبيق وحدد مدينتك أو GPS: تنتقل المواقيت والذكر فوراً إلى الساعة.",
            },
          ],
          soon: "قريباً",
          copy: "نسخ",
          copied: "تم النسخ",
        }
      : lang === "en"
        ? {
            phoneSpecs: ["Aladhan 35d", "Quran & Fasting", "Watch Sync"],
            watchSpecs: ["Finger Tap ≤160ms", "Tiles & Watch Face", "Alarm +20m"],
            phoneReq: "Android 8.0+ · com.prayerwatch.app",
            watchReq: "Wear OS 3.0+ · Galaxy Watch 4–7",
            steps: [
              {
                title: "Install on Android phone",
                desc: "Open art-zikr-phone-v1.0.0.apk directly on your Android smartphone.",
              },
              {
                title: "Install on Galaxy Watch",
                desc: "Enable wireless ADB debugging on your watch and push the Wear OS APK.",
                adb: true,
              },
              {
                title: "Automatic sync",
                desc: "Shared application ID links phone and watch automatically for prayer times and Zikr.",
              },
            ],
            soon: "Coming soon",
            copy: "Copy",
            copied: "Copied",
          }
        : {
            phoneSpecs: ["Aladhan 35 j", "Coran & Jeûne", "Synchro montre"],
            watchSpecs: ["Tap doigt ≤ 160 ms", "Tuile & Cadran", "Réveil +20 min"],
            phoneReq: "Android 8.0+ · com.prayerwatch.app",
            watchReq: "Wear OS 3.0+ · Galaxy Watch 4–7",
            steps: [
              {
                title: "Installer sur smartphone",
                desc: "Ouvrez art-zikr-phone-v1.0.0.apk directement depuis votre téléphone Android.",
              },
              {
                title: "Installer sur Galaxy Watch",
                desc: "Activez le débogage sans fil ADB sur la montre puis envoyez le paquet Wear OS.",
                adb: true,
              },
              {
                title: "Synchroniser automatiquement",
                desc: "Le même identifiant applicatif relie téléphone et montre dès l'ouverture.",
              },
            ],
            soon: "Bientôt",
            copy: "Copier",
            copied: "Copié",
          };

  return (
    <section
      className="az-sec az-bg-light"
      id="telecharger"
      aria-labelledby="telecharger-h"
    >
      <GoldDustCanvas density={50} connectLines />
      <div className="wrap">
        <div className="az-sec-head">
          <div>
            <div className="az-islamic-divider" lang="ar">
              <ShinyText lang="ar" speed={6}>
                تَحْمِيلُ التَّطْبِيقِ
              </ShinyText>
            </div>
            <h2 id="telecharger-h" className="az-h2">
              {t.download.h2}{" "}
              <span className="accent">{t.download.h2Muted}</span>
            </h2>
          </div>
          <p className="az-lead">{t.download.lead}</p>
        </div>

        <div className="az-dl-grid">
          <SpotlightPanel as="article" className="az-dl-card" spotlightColor="rgba(196, 151, 50, 0.13)">
            <div>
              <div className="az-dl-card__top">
                <span className="az-dl-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="3" />
                    <path d="M12 18h.01" />
                  </svg>
                </span>
                <span className="az-dl-card__meta">
                  {t.download.phoneCard.meta}
                </span>
              </div>
              <h3>{t.download.phoneCard.title}</h3>
              <p>{t.download.phoneCard.body}</p>
              <div className="az-dl-specs">
                {extra.phoneSpecs.map((spec) => (
                  <span className="az-dl-spec" key={spec}>
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="az-dl-card__foot">
              <a
                className="az-btn az-btn--gold"
                href="/downloads/art-zikr-phone-v1.0.0.apk"
                download
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />
                </svg>
                {t.download.phoneCard.button}
              </a>
              <span className="az-dl-card__req">{extra.phoneReq}</span>
            </div>
          </SpotlightPanel>

          <SpotlightPanel as="article" className="az-dl-card az-dl-card--forest" spotlightColor="rgba(223, 192, 108, 0.16)">
            <div>
              <div className="az-dl-card__top">
                <span className="az-dl-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="6" />
                    <polyline points="12 9 12 12 14 13.5" />
                    <path d="M9 6.3V3h6v3.3M9 17.7V21h6v-3.3" />
                  </svg>
                </span>
                <span className="az-dl-card__meta">
                  {t.download.watchCard.meta}
                </span>
              </div>
              <h3>{t.download.watchCard.title}</h3>
              <p>{t.download.watchCard.body}</p>
              <div className="az-dl-specs">
                {extra.watchSpecs.map((spec) => (
                  <span className="az-dl-spec" key={spec}>
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="az-dl-card__foot">
              <a
                className="az-btn az-btn--gold"
                href="/downloads/art-zikr-watch-v1.0.0.apk"
                download
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />
                </svg>
                {t.download.watchCard.button}
              </a>
              <span className="az-dl-card__req">{extra.watchReq}</span>
            </div>
          </SpotlightPanel>
        </div>

        <div className="az-steps">
          {extra.steps.map((step, idx) => (
            <ScrollReveal key={step.title} delay={idx * 0.08} y={14}>
              <div className="az-step">
                <div className="az-step__head">
                  <span className="az-step__num">0{idx + 1}</span>
                  <h4>{step.title}</h4>
                </div>
                <p>{step.desc}</p>
                {step.adb && (
                  <button
                    type="button"
                    className="az-adb-chip"
                    onClick={handleCopyAdb}
                  >
                    <span>{adbCmd}</span>
                    <span>{copied ? extra.copied : extra.copy}</span>
                  </button>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="az-stores-bar">
          <span className="az-stores-bar__text">{t.download.storesNote}</span>
          <div className="az-stores-badges">
            <span className="az-store-pill">
              App Store (iOS + watchOS) <em>{extra.soon}</em>
            </span>
            <span className="az-store-pill">
              Google Play Store <em>{extra.soon}</em>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { t } = useLanguage();

  return (
    <section
      className="az-sec az-bg-sand"
      id="faq"
      aria-labelledby="faq-h"
    >
      <WavesCanvas
        lineColor="rgba(196, 151, 50, 0.2)"
        accentLineColor="rgba(9, 36, 24, 0.07)"
        waveSpeedX={0.009}
        waveSpeedY={0.006}
        waveAmpX={20}
        waveAmpY={11}
        yGap={38}
      />
      <div className="wrap">
        <div className="az-faq-grid">
          <div className="az-faq-left">
            <div style={{ display: "grid", gap: "10px" }}>
              <h2 id="faq-h" className="az-h2">
                {t.faq.h2}
              </h2>
              <p className="az-lead">{t.faq.lead}</p>
            </div>
            <ContactOnboardingInline />
          </div>

          <div>
            {t.faq.items.map((item, idx) => (
              <ScrollReveal key={item.q} delay={idx * 0.05} y={14}>
                <div className="az-faq-item">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterClosing() {
  const { t, lang } = useLanguage();
  const privacyLabel =
    lang === "ar"
      ? "سياسة الخصوصية"
      : lang === "en"
        ? "Privacy Policy"
        : "Politique de confidentialité";

  return (
    <footer
      className="az-footer az-bg-emerald"
      id="contact"
      aria-labelledby="close-h"
    >
      <GoldDustCanvas density={46} darkSurface connectLines />
      <div className="wrap">
        <div className="az-footer__cta">
          <div style={{ display: "grid", gap: "10px", maxWidth: "620px" }}>
            <h2 id="close-h" className="az-h2">
              {t.close.h2}
            </h2>
            <p className="az-lead" style={{ color: "var(--ink-on-dark-muted)" }}>
              {t.close.sub}
            </p>
          </div>
          <a className="az-btn az-btn--gold az-btn--lg" href="/#telecharger">
            {t.close.cta}
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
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
        </div>

        <div className="az-footer__cols">
          <div className="az-footer__brand" style={{ display: "grid", gap: "14px", alignContent: "start" }}>
            <Link
              className="az-brand"
              href="/"
              style={{ color: "var(--ink-on-dark)" }}
            >
              <img
                className="az-brand__logo"
                src="/images/logo.png"
                alt=""
                width={32}
                height={32}
              />
              <span>Art Zikr</span>
            </Link>
            <p
              style={{
                margin: 0,
                fontSize: "14.5px",
                color: "var(--ink-on-dark-muted)",
                maxWidth: "34ch",
              }}
            >
              {t.footer.lede}
            </p>
          </div>

          <div className="az-footer__col">
            <h3>{t.footer.colProduct}</h3>
            <ul>
              <li className="az-desktop-only">
                <a href="/#apercu">{t.nav.overview}</a>
              </li>
              <li>
                <a href="/#zikiri">{t.nav.zikiri}</a>
              </li>
              <li>
                <a href="/#montres">{t.nav.watches}</a>
              </li>
            </ul>
          </div>

          <div className="az-footer__col">
            <h3>{t.footer.colPlatforms}</h3>
            <ul>
              {t.footer.platformsList.map((p) => (
                <li key={p}>
                  <a href="/#telecharger">{p}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="az-footer__col">
            <h3>{t.footer.colResources}</h3>
            <ul>
              <li>
                <a href="/#faq">{t.nav.faq}</a>
              </li>
              <li>
                <a href="/#telecharger">{t.nav.download}</a>
              </li>
              <li>
                <Link href="/privacy">{privacyLabel}</Link>
              </li>
            </ul>
          </div>

          <div className="az-footer__col">
            <h3>{t.footer.colContact}</h3>
            <ul>
              <li>
                <a
                  href="/#contact-equipe"
                  style={{
                    color: "var(--gold-bright)",
                    fontWeight: 600,
                  }}
                >
                  {t.faq.contactLink}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="az-footer__bottom">
          <span>{t.footer.copyright}</span>
          <div className="az-footer__legal">
            <Link href="/privacy">{privacyLabel}</Link>
            <span aria-hidden="true">·</span>
            <span>FR · EN · العربية</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
