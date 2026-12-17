"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type Channel = "whatsapp" | "phone" | "email";
type Step = 1 | 2 | 3 | 4 | 5 | 6;

export function ContactOnboardingInline() {
  const { lang } = useLanguage();
  const [step, setStep] = useState<Step>(1);
  const [topic, setTopic] = useState("");
  const [device, setDevice] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<Channel | null>(null);
  const [contactValue, setContactValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const copy =
    lang === "ar"
      ? {
          kicker: "تواصل مع فريق Art Zikr",
          step1Q: "كيف يمكننا مساعدتك؟",
          step1Sub: "اختر موضوعك لنوجّه رسالتك مباشرة للفريق المختص.",
          topics: [
            { id: "beta-ios", title: "النسخة التجريبية iOS وApple Watch", desc: "الحصول على دعوة TestFlight عند الإطلاق" },
            { id: "support", title: "دعم Android وGalaxy Watch", desc: "تثبيت APK أو مزامنة الساعة أو ضبط المستشعر" },
            { id: "feature", title: "اقتراح ميزة جديدة", desc: "أذكار إضافية أو طرق حساب أو واجهات ساعة" },
            { id: "partner", title: "شراكة أو مسجد", desc: "تعاون مجتمعي أو توزيع جماعي" },
          ],
          step2Q: "ما هو جهازك الحالي؟",
          step2Sub: "تساعدنا هذه المعلومة على إعطائك إجابة تقنية دقيقة.",
          devices: [
            { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
            { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
            { id: "phone-only", title: "هاتف ذكي فقط", desc: "Android أو iPhone دون ساعة" },
            { id: "other", title: "ساعة ذكية أخرى", desc: "Wear OS آخر أو نظام مختلف" },
          ],
          step3Q: "كيف يمكننا مناداتك؟",
          step3Ph: "الاسم الكامل (مثال: يونس)",
          step4Q: (n: string) => `مرحباً أستاذ/ة ${n}، ما هي رسالتك؟`,
          step4Ph: "اكتب تفاصيل سؤالك أو اقتراحك هنا...",
          step5Q: "سيحتاج فريقنا للتواصل معك. كيف تفضّل أن نردّ عليك؟",
          channels: [
            { id: "whatsapp" as Channel, label: "WhatsApp", ph: "+33 6 12 34 56 78", type: "tel" },
            { id: "phone" as Channel, label: "الهاتف", ph: "+33 6 12 34 56 78", type: "tel" },
            { id: "email" as Channel, label: "البريد الإلكتروني", ph: "nom@exemple.com", type: "email" },
          ],
          back: "السابق",
          next: "متابعة",
          send: "إرسال الرسالة",
          sending: "جارٍ الإرسال...",
          doneTitle: (n: string) => `شكراً لك ${n}`,
          doneSub: (ch: string, val: string) =>
            `تم إرسال رسالتك بنجاح. سيتواصل معك فريق Art Zikr عبر ${ch} (${val}).`,
          again: "إرسال رسالة أخرى",
          errName: "يرجى كتابة اسمك للمتابعة.",
          errMsg: "يرجى كتابة رسالتك للمتابعة.",
          errChannel: "يرجى اختيار وسيلة التواصل وإدخال بياناتك.",
        }
      : lang === "en"
        ? {
            kicker: "Talk to the Art Zikr team",
            step1Q: "What brings you here?",
            step1Sub: "Pick a topic so your request reaches the right person.",
            topics: [
              { id: "beta-ios", title: "iOS & Apple Watch Beta", desc: "Request TestFlight access ahead of App Store launch" },
              { id: "support", title: "Android & Galaxy Watch Support", desc: "APK install, watch sync or tap sensor calibration" },
              { id: "feature", title: "Feature Suggestion", desc: "New Zikr presets, calculation methods or watch widgets" },
              { id: "partner", title: "Partnership / Mosque", desc: "Community rollout or collaboration" },
            ],
            step2Q: "Which devices do you use?",
            step2Sub: "This lets us tailor technical guidance to your watch and phone.",
            devices: [
              { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
              { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
              { id: "phone-only", title: "Smartphone only", desc: "Android or iPhone without watch" },
              { id: "other", title: "Other smartwatch", desc: "Other Wear OS or wearable" },
            ],
            step3Q: "How should we call you?",
            step3Ph: "Your full name",
            step4Q: (n: string) => `Welcome ${n}, what is your message?`,
            step4Ph: "Share your question, watch details or suggestion...",
            step5Q: "Our team will need to get back to you. How would you like us to reach out?",
            channels: [
              { id: "whatsapp" as Channel, label: "WhatsApp", ph: "+33 6 12 34 56 78", type: "tel" },
              { id: "phone" as Channel, label: "Phone", ph: "+33 6 12 34 56 78", type: "tel" },
              { id: "email" as Channel, label: "Email", ph: "name@example.com", type: "email" },
            ],
            back: "Back",
            next: "Continue",
            send: "Send message",
            sending: "Sending...",
            doneTitle: (n: string) => `Thank you, ${n}`,
            doneSub: (ch: string, val: string) =>
              `Your message is in. Our team will reach out via ${ch} (${val}).`,
            again: "Send another message",
            errName: "Please enter your name to continue.",
            errMsg: "Please write your message to continue.",
            errChannel: "Please pick a contact method and enter your details.",
          }
        : {
            kicker: "Écrire à l'équipe Art Zikr",
            step1Q: "Quel est votre besoin ?",
            step1Sub: "Choisissez un sujet pour orienter votre demande.",
            topics: [
              { id: "beta-ios", title: "Bêta iOS & Apple Watch", desc: "Invitation TestFlight avant l'App Store" },
              { id: "support", title: "Support Android & Galaxy Watch", desc: "APK, synchro montre ou capteur" },
              { id: "feature", title: "Suggérer une idée", desc: "Nouveaux Zikr, calculs ou cadrans" },
              { id: "partner", title: "Partenariat / Mosquée", desc: "Déploiement ou collaboration" },
            ],
            step2Q: "Quel équipement utilisez-vous ?",
            step2Sub: "Pour adapter notre réponse à votre montre et téléphone.",
            devices: [
              { id: "galaxy-android", title: "Galaxy Watch + Android", desc: "Wear OS & Android" },
              { id: "apple-ios", title: "Apple Watch + iPhone", desc: "watchOS & iOS" },
              { id: "phone-only", title: "Smartphone uniquement", desc: "Android ou iPhone sans montre" },
              { id: "other", title: "Autre montre connectée", desc: "Autre Wear OS ou wearable" },
            ],
            step3Q: "Comment pouvons-nous vous appeler ?",
            step3Ph: "Votre nom complet (ex. Younous Boré)",
            step4Q: (n: string) => `Bien Mme/M. ${n}, quel est votre message ?`,
            step4Ph: "Posez votre question ou partagez votre message...",
            step5Q:
              "Notre équipe aura besoin de vous recontacter. Comment souhaitez-vous qu'on vous contacte ?",
            channels: [
              { id: "whatsapp" as Channel, label: "WhatsApp", ph: "+33 6 12 34 56 78", type: "tel" },
              { id: "phone" as Channel, label: "Téléphone", ph: "+33 6 12 34 56 78", type: "tel" },
              { id: "email" as Channel, label: "Email", ph: "nom@exemple.com", type: "email" },
            ],
            back: "Retour",
            next: "Continuer",
            send: "Envoyer",
            sending: "Envoi en cours...",
            doneTitle: (n: string) => `Merci Mme/M. ${n}`,
            doneSub: (ch: string, val: string) =>
              `Votre message a bien été transmis. Notre équipe vous recontactera via ${ch} (${val}).`,
            again: "Nouveau message",
            errName: "Indiquez votre nom complet pour continuer.",
            errMsg: "Écrivez votre message pour passer à la dernière étape.",
            errChannel: "Choisissez un moyen de contact et renseignez votre coordonnée.",
          };

  const activeChannelObj = copy.channels.find((c) => c.id === channel) || null;
  const progressPct = Math.min(100, step * 20);

  const pickTopic = (title: string) => {
    setTopic(title);
    setError("");
    setStep(2);
  };

  const pickDevice = (title: string) => {
    setDevice(title);
    setError("");
    setStep(3);
  };

  const goStep4 = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError(copy.errName);
      return;
    }
    setStep(4);
  };

  const goStep5 = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!message.trim()) {
      setError(copy.errMsg);
      return;
    }
    setStep(5);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!channel || !contactValue.trim()) {
      setError(copy.errChannel);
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
          name: name.trim(),
          message: message.trim(),
          channel,
          contactValue: contactValue.trim(),
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'envoi.");
      } else {
        setStep(6);
      }
    } catch {
      setError("Erreur réseau lors de l'envoi. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setStep(1);
    setTopic("");
    setDevice("");
    setName("");
    setMessage("");
    setChannel(null);
    setContactValue("");
    setError("");
  };

  return (
    <div className="az-onb-inline" id="contact-equipe">
      <div className="az-onb-inline__top">
        <span className="az-onb-kicker">{copy.kicker}</span>
        {step < 6 && <span className="az-onb-step">0{step} / 05</span>}
      </div>

      <div className="az-onb-progress">
        <motion.div
          className="az-onb-progress__fill"
          animate={{ width: `${progressPct}%` }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
        />
      </div>

      <div className="az-onb-inline__body">
        {step > 1 && step < 6 && (topic || device) && (
          <div className="az-onb-summary">
            {topic && (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
              >
                {topic}
              </button>
            )}
            {device && step > 2 && (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(2);
                }}
              >
                {device}
              </button>
            )}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="onb-step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="az-onb-step-form"
            >
              <div>
                <h3 className="az-onb-q">{copy.step1Q}</h3>
                <p className="az-onb-sub">{copy.step1Sub}</p>
              </div>
              <div className="az-onb-choices">
                {copy.topics.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`az-onb-choice ${topic === item.title ? "is-selected" : ""}`}
                    onClick={() => pickTopic(item.title)}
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
              key="onb-step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="az-onb-step-form"
            >
              <div>
                <h3 className="az-onb-q">{copy.step2Q}</h3>
                <p className="az-onb-sub">{copy.step2Sub}</p>
              </div>
              <div className="az-onb-choices">
                {copy.devices.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`az-onb-choice ${device === item.title ? "is-selected" : ""}`}
                    onClick={() => pickDevice(item.title)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </button>
                ))}
              </div>
              <div className="az-onb-inline__actions">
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
              key="onb-step-3"
              onSubmit={goStep4}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="az-onb-step-form"
            >
              <label htmlFor="az-contact-name" className="az-onb-q">
                {copy.step3Q}
              </label>
              <input
                id="az-contact-name"
                type="text"
                className="az-onb-input"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder={copy.step3Ph}
                autoComplete="name"
                autoFocus
              />
              {error && <p className="az-onb-error">{error}</p>}
              <div className="az-onb-inline__actions">
                <button
                  type="button"
                  className="az-btn az-btn--ghost"
                  onClick={() => {
                    setError("");
                    setStep(2);
                  }}
                >
                  {copy.back}
                </button>
                <button type="submit" className="az-btn az-btn--gold">
                  {copy.next}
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
                </button>
              </div>
            </motion.form>
          )}

          {step === 4 && (
            <motion.form
              key="onb-step-4"
              onSubmit={goStep5}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="az-onb-step-form"
            >
              <label htmlFor="az-contact-msg" className="az-onb-q">
                {copy.step4Q(name.trim())}
              </label>
              <textarea
                id="az-contact-msg"
                rows={4}
                className="az-onb-input az-onb-textarea"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError("");
                }}
                placeholder={copy.step4Ph}
                autoFocus
              />
              {error && <p className="az-onb-error">{error}</p>}
              <div className="az-onb-inline__actions">
                <button
                  type="button"
                  className="az-btn az-btn--ghost"
                  onClick={() => {
                    setError("");
                    setStep(3);
                  }}
                >
                  {copy.back}
                </button>
                <button type="submit" className="az-btn az-btn--gold">
                  {copy.next}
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
                </button>
              </div>
            </motion.form>
          )}

          {step === 5 && (
            <motion.form
              key="onb-step-5"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="az-onb-step-form"
            >
              <p className="az-onb-q">{copy.step5Q}</p>

              <div className="az-channel-pills" role="group" aria-label="Contact channel">
                {copy.channels.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className={`az-channel-pill ${channel === ch.id ? "is-selected" : ""}`}
                    aria-pressed={channel === ch.id}
                    onClick={() => {
                      setChannel(ch.id);
                      setContactValue("");
                      setError("");
                    }}
                  >
                    {ch.id === "whatsapp" && (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    )}
                    {ch.id === "phone" && (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    )}
                    {ch.id === "email" && (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="3" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    )}
                    <span>{ch.label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeChannelObj && (
                  <motion.div
                    key={activeChannelObj.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <input
                      type={activeChannelObj.type}
                      className="az-onb-input"
                      value={contactValue}
                      onChange={(e) => {
                        setContactValue(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder={activeChannelObj.ph}
                      autoFocus
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {error && <p className="az-onb-error">{error}</p>}

              <div className="az-onb-inline__actions">
                <button
                  type="button"
                  className="az-btn az-btn--ghost"
                  onClick={() => {
                    setError("");
                    setStep(4);
                  }}
                  disabled={submitting}
                >
                  {copy.back}
                </button>
                <button
                  type="submit"
                  className="az-btn az-btn--gold"
                  disabled={submitting || !channel}
                >
                  {submitting ? copy.sending : copy.send}
                </button>
              </div>
            </motion.form>
          )}

          {step === 6 && (
            <motion.div
              key="onb-step-6"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24 }}
              className="az-onb-done"
            >
              <div className="az-onb-check" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="az-onb-q">{copy.doneTitle(name.trim())}</h3>
              <p className="az-onb-sub" style={{ marginBottom: 0 }}>
                {copy.doneSub(activeChannelObj?.label || "", contactValue.trim())}
              </p>
              <button
                type="button"
                className="az-btn az-btn--ghost"
                onClick={resetAll}
              >
                {copy.again}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
