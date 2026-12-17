"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface ContactOnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactOnboardingModal({
  open,
  onClose,
}: ContactOnboardingModalProps) {
  const { lang } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [topic, setTopic] = useState<string>("");
  const [device, setDevice] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const copy =
    lang === "ar"
      ? {
          kicker: "تواصل مع فريق Art Zikr",
          close: "إغلاق",
          back: "السابق",
          next: "متابعة",
          send: "إرسال الطلب",
          sending: "جارٍ الإرسال...",
          step1Title: "كيف يمكننا مساعدتك؟",
          step1Sub: "اختر موضوعك لنوجّه رسالتك مباشرة للفريق المختص.",
          topics: [
            { id: "beta-ios", title: "النسخة التجريبية iOS وApple Watch", desc: "الحصول على دعوة TestFlight عند الإطلاق" },
            { id: "support", title: "دعم Android وGalaxy Watch", desc: "تثبيت APK أو مزامنة الساعة أو ضبط المستشعر" },
            { id: "feature", title: "اقتراح ميزة جديدة", desc: "أذكار إضافية أو طرق حساب أو واجهات ساعة" },
            { id: "partner", title: "شراكة أو مسجد", desc: "تعاون مجتمعي أو توزيع جماعي" },
          ],
          step2Title: "ما هو جهازك الحالي؟",
          step2Sub: "تساعدنا هذه المعلومة على إعطائك إجابة تقنية دقيقة.",
          devices: [
            { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
            { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
            { id: "phone-only", title: "هاتف ذكي فقط", desc: "Android أو iPhone دون ساعة" },
            { id: "other", title: "ساعة ذكية أخرى", desc: "Wear OS آخر أو نظام مختلف" },
          ],
          step3Title: "بياناتك ورسالتك",
          step3Sub: "نردّ مباشرة على بريدك الإلكتروني.",
          nameLabel: "الاسم",
          namePh: "مثال: يونس",
          emailLabel: "البريد الإلكتروني",
          emailPh: "nom@exemple.com",
          msgLabel: "رسالتك",
          msgPh: "اكتب تفاصيل طلبك أو سؤالك هنا...",
          doneTitle: "تم استلام رسالتك",
          doneSub: "شكراً لك. تم إرسال تفاصيلك إلى فريق Art Zikr وسنرد عليك قريباً.",
          doneBtn: "العودة إلى الموقع",
          errFields: "يرجى ملء الاسم والبريد الإلكتروني والرسالة.",
        }
      : lang === "en"
        ? {
            kicker: "Art Zikr Team Onboarding",
            close: "Close",
            back: "Back",
            next: "Continue",
            send: "Send to the team",
            sending: "Sending...",
            step1Title: "What brings you here?",
            step1Sub: "Pick a topic so your request reaches the right person.",
            topics: [
              { id: "beta-ios", title: "iOS & Apple Watch Beta", desc: "Request TestFlight access ahead of App Store launch" },
              { id: "support", title: "Android & Galaxy Watch Support", desc: "APK install, watch sync or tap sensor calibration" },
              { id: "feature", title: "Feature Suggestion", desc: "New Zikr presets, calculation methods or watch widgets" },
              { id: "partner", title: "Partnership / Mosque", desc: "Community rollout or collaboration" },
            ],
            step2Title: "Which devices do you use?",
            step2Sub: "This lets us tailor technical guidance to your watch and phone.",
            devices: [
              { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
              { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
              { id: "phone-only", title: "Smartphone only", desc: "Android or iPhone without watch" },
              { id: "other", title: "Other smartwatch", desc: "Other Wear OS or wearable" },
            ],
            step3Title: "Your details and message",
            step3Sub: "We reply directly to your email address.",
            nameLabel: "Name",
            namePh: "e.g. Younous",
            emailLabel: "Email address",
            emailPh: "name@example.com",
            msgLabel: "Message",
            msgPh: "Tell us what you need or share your feedback...",
            doneTitle: "Request sent",
            doneSub: "Thank you. Your details have been delivered to the Art Zikr team.",
            doneBtn: "Back to site",
            errFields: "Please enter your name, a valid email and a message.",
          }
        : {
            kicker: "Contact guidé · Équipe Art Zikr",
            close: "Fermer",
            back: "Retour",
            next: "Continuer",
            send: "Envoyer à l'équipe",
            sending: "Envoi en cours...",
            step1Title: "Quel est votre besoin ?",
            step1Sub: "Choisissez un sujet pour qualifier votre demande en quelques secondes.",
            topics: [
              { id: "beta-ios", title: "Accès Bêta iOS & Apple Watch", desc: "Être invité sur TestFlight avant la sortie App Store" },
              { id: "support", title: "Support Android & Galaxy Watch", desc: "Installation APK, synchro montre ou réglage capteur" },
              { id: "feature", title: "Suggérer une fonctionnalité", desc: "Nouveaux Zikr, méthodes de calcul ou widgets cadran" },
              { id: "partner", title: "Partenariat / Mosquée", desc: "Déploiement communautaire ou collaboration" },
            ],
            step2Title: "Quel équipement utilisez-vous ?",
            step2Sub: "Cela nous aide à vous répondre avec précision selon votre montre.",
            devices: [
              { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
              { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
              { id: "phone-only", title: "Smartphone uniquement", desc: "Android ou iPhone sans montre" },
              { id: "other", title: "Autre montre connectée", desc: "Autre Wear OS ou montre" },
            ],
            step3Title: "Vos coordonnées & message",
            step3Sub: "Votre demande est transmise directement à l'équipe par email.",
            nameLabel: "Prénom / Nom",
            namePh: "Ex. Younous",
            emailLabel: "Adresse email",
            emailPh: "nom@exemple.com",
            msgLabel: "Votre message",
            msgPh: "Décrivez votre besoin, modèle de montre ou question...",
            doneTitle: "Message envoyé",
            doneSub: "Merci. Votre demande a bien été transmise à l'équipe Art Zikr.",
            doneBtn: "Retour au site",
            errFields: "Veuillez renseigner votre nom, un email valide et votre message.",
          };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setTopic("");
      setDevice("");
      setName("");
      setEmail("");
      setMessage("");
      setError("");
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(copy.errFields);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          device,
          name,
          email,
          message,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur d'envoi SMTP.");
      } else {
        setStep(4);
      }
    } catch {
      setError("Erreur réseau lors de l'envoi. Vérifiez que le serveur Next.js tourne.");
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="az-onb-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-label={copy.kicker}
        >
          <motion.div
            className="az-onb-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header & progress */}
            <div className="az-onb-head">
              <div>
                <span className="az-onb-kicker">{copy.kicker}</span>
                {step < 4 && (
                  <span className="az-onb-step">0{step} / 03</span>
                )}
              </div>
              <button
                type="button"
                className="az-onb-close"
                onClick={resetAndClose}
                aria-label={copy.close}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
                </svg>
              </button>
            </div>

            <div className="az-onb-progress">
              <motion.div
                className="az-onb-progress__fill"
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>

            <div className="az-onb-body">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="onb-1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="az-onb-title">{copy.step1Title}</h3>
                    <p className="az-onb-sub">{copy.step1Sub}</p>

                    <div className="az-onb-choices">
                      {copy.topics.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`az-onb-choice ${topic === item.title ? "is-selected" : ""}`}
                          onClick={() => {
                            setTopic(item.title);
                            setStep(2);
                          }}
                        >
                          <strong>{item.title}</strong>
                          <span>{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="onb-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="az-onb-title">{copy.step2Title}</h3>
                    <p className="az-onb-sub">{copy.step2Sub}</p>

                    <div className="az-onb-choices">
                      {copy.devices.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`az-onb-choice ${device === item.title ? "is-selected" : ""}`}
                          onClick={() => {
                            setDevice(item.title);
                            setStep(3);
                          }}
                        >
                          <strong>{item.title}</strong>
                          <span>{item.desc}</span>
                        </button>
                      ))}
                    </div>

                    <div className="az-onb-foot">
                      <button
                        type="button"
                        className="az-btn az-btn--ghost"
                        onClick={() => setStep(1)}
                      >
                        {copy.back}
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="onb-3"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="az-onb-title">{copy.step3Title}</h3>
                    <p className="az-onb-sub">{copy.step3Sub}</p>

                    <div className="az-onb-summary">
                      <button type="button" onClick={() => setStep(1)}>
                        {topic}
                      </button>
                      <button type="button" onClick={() => setStep(2)}>
                        {device}
                      </button>
                    </div>

                    <div className="az-onb-fields">
                      <div className="az-onb-row">
                        <label className="az-field">
                          <span>{copy.nameLabel}</span>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={copy.namePh}
                          />
                        </label>
                        <label className="az-field">
                          <span>{copy.emailLabel}</span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={copy.emailPh}
                          />
                        </label>
                      </div>
                      <label className="az-field">
                        <span>{copy.msgLabel}</span>
                        <textarea
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={copy.msgPh}
                        />
                      </label>
                    </div>

                    {error && <p className="az-onb-error">{error}</p>}

                    <div className="az-onb-foot">
                      <button
                        type="button"
                        className="az-btn az-btn--ghost"
                        onClick={() => setStep(2)}
                        disabled={submitting}
                      >
                        {copy.back}
                      </button>
                      <button
                        type="submit"
                        className="az-btn az-btn--gold"
                        disabled={submitting}
                      >
                        {submitting ? copy.sending : copy.send}
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 4 && (
                  <motion.div
                    key="onb-4"
                    className="az-onb-done"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  >
                    <div className="az-onb-check" aria-hidden="true">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="az-onb-title">{copy.doneTitle}</h3>
                    <p className="az-onb-sub">{copy.doneSub}</p>
                    <button
                      type="button"
                      className="az-btn az-btn--gold"
                      onClick={resetAndClose}
                    >
                      {copy.doneBtn}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
