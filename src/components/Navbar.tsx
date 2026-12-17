"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Lang } from "@/i18n/translations";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="az-nav">
      <div className="wrap az-nav__inner">
        <a className="skip-link" href="#top">
          {t.skipLink}
        </a>

        <Link className="az-brand" href="/">
          <img
            className="az-brand__logo"
            src="/images/logo.png"
            alt=""
            width={32}
            height={32}
          />
          <span>Art Zikr</span>
          <span className="az-brand__ar" lang="ar" aria-hidden="true">
            فَنُّ الذِّكْرِ
          </span>
        </Link>

        <nav className="az-nav__links" aria-label={t.nav.menuLabel}>
          <a href="/#apercu">{t.nav.overview}</a>
          <a href="/#zikiri">{t.nav.zikiri}</a>
          <a href="/#montres">{t.nav.watches}</a>
          <a href="/#faq">{t.nav.faq}</a>
        </nav>

        <div className="az-nav__right">
          <div className="az-lang" role="group" aria-label="Language">
            {(["fr", "en", "ar"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                className="az-lang__btn"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {lang === code && (
                  <motion.span
                    layoutId="az-lang-pill"
                    className="az-lang__pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="az-lang__text">{code.toUpperCase()}</span>
              </button>
            ))}
          </div>

          <a className="az-btn az-btn--gold az-nav__cta" href="/#telecharger">
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
