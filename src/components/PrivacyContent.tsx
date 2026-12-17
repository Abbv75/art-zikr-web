"use client";

import React from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ScrollChoreography";
import { FooterClosing } from "@/components/Sections";
import { GoldDustCanvas } from "@/components/reactbits/GoldDustCanvas";
import { ShinyText } from "@/components/reactbits/ShinyText";

interface PolicySection {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PermissionRow {
  permission: string;
  platform: string;
  purpose: string;
  shared: string;
}

export function PrivacyContent() {
  const { lang } = useLanguage();

  const content =
    lang === "ar"
      ? {
          backHome: "العودة إلى الرئيسية",
          arTag: "سِيَاسَةُ الْخُصُوصِيَّةِ",
          title: "سياسة الخصوصية",
          titleAccent: "Art Zikr",
          updated: "آخر تحديث: 17 ديسمبر 2026 · المعرّف: com.prayerwatch.app",
          lead: "تنطبق هذه السياسة على تطبيق Art Zikr (Android وWear OS وiOS وwatchOS) وموقعه الإلكتروني، وهي متوافقة مع متطلبات Apple App Store وGoogle Play Store.",
          highlights: [
            { label: "دون حساب", value: "لا يتطلب إنشاء حساب أو تسجيل دخول" },
            { label: "صفر تتبع", value: "لا إعلانات ولا أدوات تحليل أو تتبع" },
            { label: "محلي 100%", value: "تُحفظ بياناتك على هاتفك وساعتك فقط" },
            { label: "دون بيع بيانات", value: "لا نشارك ولا نبيع أي بيانات شخصية" },
          ],
          permHeading: "الأذونات والمستشعرات المستخدمة",
          permCols: ["الإذن / المستشعر", "المنصة", "الاستخدام الدقيق", "مشاركة خارجية"],
          permissions: [
            {
              permission: "الموقع الجغرافي (GPS أو اختياري)",
              platform: "Android · iOS",
              purpose: "حساب مواقيت الصلاة لـ 35 يوماً عبر Aladhan (أو إدخال المدينة يدوياً).",
              shared: "إحداثيات/مدينة إلى Aladhan فقط عند التحديث",
            },
            {
              permission: "مستشعرات الحركة (التسارع والجيروسكوب)",
              platform: "Wear OS · watchOS",
              purpose: "كشف نقرة الإصبع لعداد Zikiri Meter وتجاهل حركات المعصم.",
              shared: "معالجة محلية 100% — لا تغادر الساعة",
            },
            {
              permission: "كشف السكون والنوم والتنبيهات",
              platform: "Wear OS · watchOS",
              purpose: "تشغيل منبّه ما بعد الصلاة عند رصد النوم وتفعيل الإشعارات المحلية.",
              shared: "محلي 100% — لا يُرسل لأي خادم",
            },
            {
              permission: "مزامنة الساعة (Data Layer / WatchConnectivity)",
              platform: "الهاتف ↔ الساعة",
              purpose: "نقل مواقيت الصلاة وجلسات الذكر والإعدادات بين أجهزتك مباشرة.",
              shared: "اتصال مباشر بين أجهزتك فقط",
            },
            {
              permission: "الصوت المحلي والتخزين",
              platform: "Android · Wear OS",
              purpose: "تشغيل تلاوة القرآن وحفظ الجداول والمفضلة دون اتصال.",
              shared: "محلي 100%",
            },
          ] as PermissionRow[],
          sections: [
            {
              id: "donnees",
              num: "01",
              title: "البيانات التي نعالجها والغرض منها",
              paragraphs: [
                "صُمّم تطبيق Art Zikr ليعمل بأقصى قدر من الخصوصية ودون اتصال بالإنترنت. لا نطلب إنشاء حساب، ولا نجمع اسمك أو بريدك الإلكتروني أو رقم هاتفك داخل التطبيق.",
              ],
              bullets: [
                "الموقع الجغرافي (اختياري): عند تفعيل GPS، تُستخدم الإحداثيات فقط لجلب مواقيت الصلاة لمدة 35 يوماً عبر Aladhan. يمكنك رفض الموقع وإدخال مدينتك يدوياً.",
                "بيانات الحركة والذكر والمنبّه: تُعالج بيانات مقياس التسارع والجيروسكوب والسكون محلياً بالكامل على ساعتك الذكية لحساب التسبيح بالاهتزاز وتشغيل المنبّه، ولا تُرفع إلى أي خادم.",
                "تفضيلات التطبيق: تُخزّن الإعدادات وسجل جلسات Zikiri وتنبيهات الصيام محلياً على جهازك وتتم مزامنتها مباشرة مع ساعتك.",
                "نموذج التواصل في الموقع: إذا تواصلت معنا طوعياً عبر الموقع، نستخدم البيانات التي تدخلها (الاسم، الرسالة، وسيلة التواصل المختارة) للرد على طلبك فقط.",
              ],
            },
            {
              id: "tiers",
              num: "02",
              title: "الخدمات الخارجية وعدم وجود تتبّع",
              paragraphs: [
                "لا يحتوي تطبيق Art Zikr على أي شبكات إعلانية أو أدوات تحليلات سلوكية أو وسطاء بيانات.",
                "الخدمة الخارجية الوحيدة التي يتصل بها التطبيق هي واجهة Aladhan API (api.aladhan.com) لتنزيل جداول مواقيت الصلاة (35 يوماً متجددة) بناءً على مدينتك أو إحداثياتك وطريقة الحساب المختارة.",
              ],
            },
            {
              id: "suppression",
              num: "03",
              title: "الاحتفاظ بالبيانات وطريقة حذفها",
              paragraphs: [
                "بما أن Art Zikr لا ينشئ حساباً سحابياً ولا يحتفظ بقاعدة بيانات للمستخدمين، تبقى جميع بيانات التطبيق على أجهزتك تحت سيطرتك الكاملة.",
              ],
              bullets: [
                "لحذف جميع بيانات التطبيق فوراً: قم بإلغاء تثبيت Art Zikr أو مسح بيانات التخزين من إعدادات Android / Wear OS / iOS / watchOS.",
                "لطلب حذف رسالة أرسلتها عبر نموذج التواصل في الموقع: يمكنك مراسلتنا في أي وقت وسنقوم بحذفها فوراً.",
              ],
            },
            {
              id: "securite",
              num: "04",
              title: "الأمان وخصوصية الأطفال",
              paragraphs: [
                "تتم جميع الاتصالات الشبكية (جلب مواقيت Aladhan أو إرسال نموذج التواصل) عبر بروتوكول HTTPS/TLS المشفّر.",
                "التطبيق مناسب للجميع ولا يجمع عن قصد أي بيانات شخصية من الأطفال دون سن 13 عاماً (أو 16 عاماً حسب القانون الأوروبي RGPD).",
              ],
            },
            {
              id: "droits",
              num: "05",
              title: "حقوقك (RGPD وApple وGoogle)",
              paragraphs: [
                "يحق لك في أي وقت سحب إذن الموقع أو المستشعرات أو الإشعارات من إعدادات النظام، وطلب الوصول إلى أي مراسلات بريدية أرسلتها لفريق الدعم أو تعديلها أو حذفها.",
              ],
            },
            {
              id: "contact",
              num: "06",
              title: "التواصل وتحديثات السياسة",
              paragraphs: [
                "قد نقوم بتحديث هذه السياسة عند إضافة ميزات جديدة أو لتلبية متطلبات المتاجر، مع تحديث تاريخ المراجعة أعلاه. لأي استفسار يتعلق بالخصوصية أو لحذف مراسلاتك، تواصل مباشرة مع فريق Art Zikr.",
              ],
            },
          ] as PolicySection[],
          contactCta: "التواصل مع فريق Art Zikr",
        }
      : lang === "en"
        ? {
            backHome: "Back to home",
            arTag: "سِيَاسَةُ الْخُصُوصِيَّةِ",
            title: "Privacy Policy",
            titleAccent: "Art Zikr",
            updated: "Last updated: December 17, 2026 · App ID: com.prayerwatch.app",
            lead: "This Privacy Policy applies to the Art Zikr mobile and smartwatch apps (Android, Wear OS, iOS, watchOS) and its showcase website, in accordance with Apple App Store and Google Play Store requirements.",
            highlights: [
              { label: "No account", value: "No sign-up, login or cloud profile required" },
              { label: "Zero tracking", value: "No ads, no analytics SDKs, no third-party trackers" },
              { label: "100% local", value: "Prayer cache, Zikr sessions & settings stay on device" },
              { label: "Never sold", value: "Zero sale or sharing with data brokers" },
            ],
            permHeading: "App Permissions & Sensors",
            permCols: ["Permission / Sensor", "Platform", "Exact Purpose", "External Sharing"],
            permissions: [
              {
                permission: "Location (GPS, optional)",
                platform: "Android · iOS",
                purpose: "Fetch 35-day Aladhan prayer timetables for your location (or enter city manually).",
                shared: "Coordinates/city sent to Aladhan API only on refresh",
              },
              {
                permission: "Motion Sensors (Accelerometer & Gyroscope)",
                platform: "Wear OS · watchOS",
                purpose: "Detect short ≤160 ms finger taps for Zikiri Meter while rejecting wrist movement.",
                shared: "100% on-watch processing — never leaves device",
              },
              {
                permission: "Sleep / Stillness Detection & Alarms",
                platform: "Wear OS · watchOS",
                purpose: "Trigger the configurable post-prayer wake alarm and local prayer notifications.",
                shared: "100% local — never sent to any server",
              },
              {
                permission: "Watch Sync (Wearable Data Layer / WatchConnectivity)",
                platform: "Phone ↔ Watch",
                purpose: "Sync prayer schedules, Zikr logs, alarm settings and complications between your devices.",
                shared: "Direct device-to-device transfer only",
              },
              {
                permission: "Local Storage & Quran Audio",
                platform: "Android · Wear OS",
                purpose: "Store 35-day offline schedules, fasting reminders and local Quran loop playback.",
                shared: "100% local",
              },
            ] as PermissionRow[],
            sections: [
              {
                id: "donnees",
                num: "01",
                title: "Data Processed and Purposes",
                paragraphs: [
                  "Art Zikr is built offline-first and privacy-by-design. The app does not require an account and does not collect your name, email address, phone number, or advertising identifiers.",
                ],
                bullets: [
                  "Location (optional): When you grant When-In-Use location access (ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION on Android, NSLocationWhenInUseUsageDescription on iOS), coordinates are used strictly to retrieve 35-day prayer times from the Aladhan API. No background location tracking is performed, and you may enter your city manually instead.",
                  "Motion & Zikr Sensors: Linear acceleration, gyroscope and stillness signals used by Zikiri Meter and the post-prayer smart alarm are processed strictly in real time on your watch. On watchOS, a local Mindfulness/sensor session may keep detection active while the screen is off. Sensor streams are never uploaded.",
                  "App Preferences & History: Prayer calculation method, 35-day timetable cache, Zikr session totals, fasting alerts and alarm settings are stored locally on your phone and watch (including iOS App Group group.com.prayerwatch.app) and synced directly between your own devices.",
                  "Website Contact Onboarding: If you voluntarily contact our team via the website, the details you enter (topic, device type, full name, message and chosen callback method: WhatsApp, phone or email) are transmitted solely so our team can respond to your inquiry.",
                ],
              },
              {
                id: "tiers",
                num: "02",
                title: "Third-Party Services & No Tracking",
                paragraphs: [
                  "Art Zikr contains zero advertising networks, zero behavioral analytics SDKs, and zero cross-app tracking (Apple App Tracking Transparency is not required because we do not track users).",
                  "The only external API contacted by the mobile app is the public Aladhan Prayer Times API (api.aladhan.com) to download the 35-day prayer schedule matching your city/coordinates and selected calculation method.",
                ],
              },
              {
                id: "suppression",
                num: "03",
                title: "Data Retention & Deletion",
                paragraphs: [
                  "Because Art Zikr creates no cloud account and maintains no remote user database, all app data remains solely on your devices under your direct control.",
                ],
                bullets: [
                  "Delete all app data immediately: Uninstall Art Zikr or clear app storage in your Android, Wear OS, iOS, or watchOS system settings. All cached timetables, Zikr histories and preferences are permanently erased.",
                  "Delete website contact inquiries: You may request deletion of any message sent through our website contact flow at any time by reaching out to our team.",
                ],
              },
              {
                id: "securite",
                num: "04",
                title: "Security & Children's Privacy",
                paragraphs: [
                  "All network requests (Aladhan timetable retrieval and website contact submissions) are encrypted in transit via HTTPS/TLS.",
                  "Art Zikr is suitable for general audiences and does not knowingly collect personal information from children under 13 (or 16 where required by GDPR).",
                ],
              },
              {
                id: "droits",
                num: "05",
                title: "Your Rights (GDPR, CCPA, Apple & Google)",
                paragraphs: [
                  "You may revoke location, notification or sensor permissions at any time in your device settings. For any inquiry sent through the website contact flow, you have the right to access, rectify or delete your correspondence.",
                ],
              },
              {
                id: "contact",
                num: "06",
                title: "Updates & Contact Information",
                paragraphs: [
                  "We may update this Privacy Policy as new features are introduced or to reflect store compliance updates; the revision date at the top of this page will always be updated accordingly. For privacy questions or data deletion requests regarding Art Zikr (com.prayerwatch.app), contact our team directly.",
                ],
              },
            ] as PolicySection[],
            contactCta: "Contact the Art Zikr team",
          }
        : {
            backHome: "Retour à l'accueil",
            arTag: "سِيَاسَةُ الْخُصُوصِيَّةِ",
            title: "Politique de confidentialité",
            titleAccent: "Art Zikr",
            updated: "Dernière mise à jour : 17 décembre 2026 · Identifiant : com.prayerwatch.app",
            lead: "La présente politique de confidentialité régit les applications Art Zikr (Android, Wear OS, iOS, watchOS) ainsi que ce site vitrine, en conformité avec les exigences de l'App Store (Apple) et du Google Play Store.",
            highlights: [
              { label: "Aucun compte", value: "Utilisation immédiate sans inscription ni profil cloud" },
              { label: "Zéro tracking", value: "Aucune publicité, aucun SDK analytique ni traceur tiers" },
              { label: "100 % local", value: "Horaires, sessions Zikiri et réglages restent sur vos appareils" },
              { label: "Jamais vendu", value: "Aucun partage ni revente à des courtiers de données" },
            ],
            permHeading: "Permissions et capteurs utilisés par l'application",
            permCols: ["Permission / Capteur", "Plateforme", "Usage exact", "Partage externe"],
            permissions: [
              {
                permission: "Localisation (GPS, optionnelle)",
                platform: "Android · iOS",
                purpose: "Télécharger les 35 jours d'horaires Aladhan (ou saisie manuelle de la ville).",
                shared: "Ville/coordonnées envoyées à Aladhan uniquement lors de l'actualisation",
              },
              {
                permission: "Capteurs de mouvement (Accéléromètre & Gyroscope)",
                platform: "Wear OS · watchOS",
                purpose: "Détecter les taps courts du doigt (≤ 160 ms) du Zikiri Meter tout en filtrant le poignet.",
                shared: "Traitement 100 % local sur la montre — jamais transmis",
              },
              {
                permission: "Détection d'immobilité / sommeil & Alarmes",
                platform: "Wear OS · watchOS",
                purpose: "Déclencher le réveil intelligent après la prière et les notifications locales.",
                shared: "100 % local — aucun envoi serveur",
              },
              {
                permission: "Synchro montre (Wearable Data Layer / WatchConnectivity)",
                platform: "Téléphone ↔ Montre",
                purpose: "Synchroniser horaires, sessions Zikr, réveil et complications entre vos appareils.",
                shared: "Transfert direct appareil-à-appareil uniquement",
              },
              {
                permission: "Stockage local & Audio Coran",
                platform: "Android · Wear OS",
                purpose: "Conserver le cache 35 jours hors-ligne, le suivi du jeûne et la lecture Coran.",
                shared: "100 % local",
              },
            ] as PermissionRow[],
            sections: [
              {
                id: "donnees",
                num: "01",
                title: "Données traitées et finalités",
                paragraphs: [
                  "Art Zikr est conçu pour fonctionner hors-ligne et respecter votre vie privée par défaut. L'application ne demande aucune création de compte et ne collecte ni nom, ni email, ni numéro de téléphone, ni identifiant publicitaire.",
                ],
                bullets: [
                  "Localisation (optionnelle) : si vous autorisez l'accès pendant l'utilisation (ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION sur Android, NSLocationWhenInUseUsageDescription sur iOS), votre position sert uniquement à récupérer les 35 jours glissants d'horaires de prière via l'API Aladhan. Aucun suivi en arrière-plan n'est effectué et vous pouvez saisir votre ville manuellement.",
                  "Capteurs de mouvement et de sommeil : l'accéléromètre linéaire (TYPE_LINEAR_ACCELERATION), le gyroscope et la détection d'immobilité utilisés pour Zikiri Meter et le réveil post-prière sont analysés en temps réel uniquement sur votre montre. Sur Apple Watch (watchOS), une session Mindfulness/capteurs locale peut maintenir le comptage écran éteint. Aucun flux capteur n'est envoyé sur un serveur.",
                  "Préférences et historique local : méthode de calcul, cache Aladhan 35 jours, totaux Zikiri, suivi du jeûne et réglages d'alarme sont enregistrés localement sur vos appareils (dont l'App Group iOS group.com.prayerwatch.app) et synchronisés directement entre votre téléphone et votre montre.",
                  "Parcours de contact du site vitrine : si vous choisissez volontairement de contacter l'équipe depuis ce site, les informations saisies (besoin, équipement, nom complet, message et canal souhaité : WhatsApp, téléphone ou email) servent exclusivement à traiter votre demande et vous répondre.",
                ],
              },
              {
                id: "tiers",
                num: "02",
                title: "Services tiers et absence de suivi",
                paragraphs: [
                  "Art Zikr n'intègre aucune régie publicitaire, aucun outil d'analyse comportementale ni aucun SDK de suivi inter-applications (aucun suivi au sens Apple App Tracking Transparency).",
                  "Le seul service tiers sollicité par l'application mobile est l'API publique Aladhan (api.aladhan.com) pour télécharger le calendrier des horaires de prière correspondant à votre ville/position et à votre méthode de calcul.",
                ],
              },
              {
                id: "suppression",
                num: "03",
                title: "Conservation et suppression des données",
                paragraphs: [
                  "Art Zikr ne créant aucun compte utilisateur et ne conservant aucune base de données distante, l'ensemble de vos données applicatives reste sous votre contrôle exclusif sur vos appareils.",
                ],
                bullets: [
                  "Suppression immédiate des données de l'application : désinstallez Art Zikr ou effacez les données de l'application dans les réglages système Android, Wear OS, iOS ou watchOS. Tous les caches Aladhan, historiques Zikiri et préférences sont définitivement effacés.",
                  "Suppression d'une demande envoyée sur le site : vous pouvez demander à tout moment l'effacement complet de tout message transmis via le parcours de contact de ce site.",
                ],
              },
              {
                id: "securite",
                num: "04",
                title: "Sécurité et protection des mineurs",
                paragraphs: [
                  "Tous les échanges réseau (actualisation des horaires Aladhan et soumission du contact sur le site web) sont chiffrés en transit via HTTPS/TLS.",
                  "Art Zikr est destiné à un public général et ne collecte sciemment aucune donnée personnelle concernant des enfants de moins de 13 ans (ou 16 ans conformément au RGPD).",
                ],
              },
              {
                id: "droits",
                num: "05",
                title: "Vos droits (RGPD, Apple & Google)",
                paragraphs: [
                  "Vous pouvez à tout moment révoquer les autorisations de localisation, de capteurs ou de notifications depuis les réglages de votre téléphone ou de votre montre. Pour toute correspondance envoyée via le site vitrine, vous disposez d'un droit d'accès, de rectification et de suppression.",
                ],
              },
              {
                id: "contact",
                num: "06",
                title: "Mises à jour et contact",
                paragraphs: [
                  "Cette politique peut être mise à jour lors de l'ajout de fonctionnalités ou d'évolutions des règles App Store et Google Play ; la date de révision affichée en haut de page est alors actualisée. Pour toute question liée à la confidentialité ou demande de suppression concernant Art Zikr (com.prayerwatch.app), contactez directement notre équipe.",
                ],
              },
            ] as PolicySection[],
            contactCta: "Contacter l'équipe Art Zikr",
          };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <ScrollProgressBar />
      <main id="top" className="az-privacy-main az-bg-light">
        <section className="az-privacy-hero az-bg-light">
          <GoldDustCanvas density={34} connectLines />
          <div className="wrap">
            <Link href="/" className="az-back-pill">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
              >
                <path
                  d="M11.5 7h-9M6.5 3l-4 4 4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {content.backHome}
            </Link>

            <div className="az-privacy-head">
              <div className="az-islamic-divider" lang="ar">
                <ShinyText lang="ar" speed={6}>
                  {content.arTag}
                </ShinyText>
              </div>
              <h1 className="az-h2" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>
                {content.title}{" "}
                <span className="accent">{content.titleAccent}</span>
              </h1>
              <p className="az-privacy-meta">{content.updated}</p>
              <p className="az-lead" style={{ maxWidth: "68ch" }}>
                {content.lead}
              </p>
            </div>

            <div className="az-privacy-highlights">
              {content.highlights.map((h) => (
                <div key={h.label} className="az-privacy-hi">
                  <span className="az-privacy-hi__tag">{h.label}</span>
                  <p>{h.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="az-privacy-body az-bg-sand">
          <div className="wrap az-privacy-stack">
            {/* Store Data Safety & Permissions Matrix */}
            <article className="az-privacy-card" id="permissions">
              <div className="az-privacy-card__head">
                <span className="az-step__num">App Store · Play Store</span>
                <h2>{content.permHeading}</h2>
              </div>
              <div className="az-perm-table-wrap">
                <table className="az-perm-table">
                  <thead>
                    <tr>
                      {content.permCols.map((col) => (
                        <th key={col} scope="col">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {content.permissions.map((row) => (
                      <tr key={row.permission}>
                        <td data-label={content.permCols[0]}>
                          <strong>{row.permission}</strong>
                        </td>
                        <td data-label={content.permCols[1]}>
                          <span className="az-perm-badge">{row.platform}</span>
                        </td>
                        <td data-label={content.permCols[2]}>{row.purpose}</td>
                        <td data-label={content.permCols[3]}>{row.shared}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {/* Detailed Policy Clauses */}
            {content.sections.map((sec) => (
              <article className="az-privacy-card" id={sec.id} key={sec.id}>
                <div className="az-privacy-card__head">
                  <span className="az-step__num">{sec.num}</span>
                  <h2>{sec.title}</h2>
                </div>
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="az-privacy-list">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.id === "contact" && (
                  <div style={{ marginTop: "18px" }}>
                    <Link href="/#contact-equipe" className="az-btn az-btn--gold">
                      {content.contactCta}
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
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
      <FooterClosing />
    </MotionConfig>
  );
}
