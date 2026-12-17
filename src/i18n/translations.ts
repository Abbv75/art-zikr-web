export type Lang = "fr" | "en" | "ar";

export interface Translation {
  lang: Lang;
  dir: "ltr" | "rtl";
  skipLink: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    overview: string;
    zikiri: string;
    watches: string;
    download: string;
    faq: string;
    cta: string;
    menuLabel: string;
    card1Title: string;
    card1Sub: string;
    card2Title: string;
    card2Sub: string;
    card3Title: string;
    card3Sub: string;
  };
  hero: {
    h1: string;
    lead: string;
    cta: string;
    ariaCollage: string;
    pauseLabel: string;
  };
  marquee: {
    items: string[];
    pauseLabel: string;
  };
  demo: {
    h2: string;
    h2Muted: string;
    lead: string;
    linkText: string;
    watchGalaxy: string;
    watchApple: string;
    tabPrayer: string;
    tabZikr: string;
    tabWake: string;
    nextPrayerLabel: string;
    nextPrayerName: string;
    nextPrayerTime: string;
    countdownPrefix: string;
    cityLabel: string;
    syncStatus: string;
    tapButton: string;
    resetButton: string;
    sensitivityLabel: string;
    cycleLabel: string;
    wakeTitle: string;
    wakeDesc: string;
    wakeOffset: string;
    phoneTitle: string;
    phoneSub: string;
    sessionsTitle: string;
  };
  zikiri: {
    h2: string;
    h2Muted: string;
    lead: string;
    cards: {
      title: string;
      body: string;
    }[];
  };
  watches: {
    h2: string;
    h2Muted: string;
    lead: string;
    features: {
      title: string;
      body: string;
    }[];
    diagramLabels: {
      center: string;
      nodes: string[];
    };
  };
  download: {
    h2: string;
    h2Muted: string;
    lead: string;
    phoneCard: {
      title: string;
      meta: string;
      body: string;
      button: string;
    };
    watchCard: {
      title: string;
      meta: string;
      body: string;
      button: string;
    };
    storesNote: string;
    requirementsTitle: string;
    requirements: string[];
  };
  faq: {
    h2: string;
    lead: string;
    contactLink: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  close: {
    h2: string;
    sub: string;
    cta: string;
  };
  footer: {
    lede: string;
    colProduct: string;
    colPlatforms: string;
    colResources: string;
    colContact: string;
    copyright: string;
    contactEmail: string;
    platformsList: string[];
  };
}

export const translations: Record<Lang, Translation> = {
  fr: {
    lang: "fr",
    dir: "ltr",
    skipLink: "Aller au contenu",
    meta: {
      title: "Art Zikr : Prière et Zikiri pour montre connectée",
      description:
        "Horaires Aladhan hors-ligne sur 35 jours, compteur Zikiri par tap du doigt et réveil intelligent sur Galaxy Watch, Apple Watch, Android et iOS.",
    },
    nav: {
      overview: "Aperçu",
      zikiri: "Zikiri Meter",
      watches: "Montres",
      download: "Télécharger",
      faq: "Questions",
      cta: "Télécharger l'APK",
      menuLabel: "Menu",
      card1Title: "Zikiri par tap du doigt",
      card1Sub: "Comptage mains libres avec filtre poignet",
      card2Title: "Horaires Aladhan 35 jours",
      card2Sub: "Calcul GPS ou ville sans connexion",
      card3Title: "Réveil après la prière",
      card3Sub: "Détection de sommeil +20 min",
    },
    hero: {
      h1: "Prière et Zikiri sur montre",
      lead: "35 jours d'horaires Aladhan hors-ligne et compteur par tap du doigt sur Galaxy Watch, Apple Watch, Android et iOS.",
      cta: "Télécharger l'APK",
      ariaCollage:
        "Aperçu des écrans Art Zikr : prochaine prière Dhuhr, compteur Zikiri 33 sur 33 et réveil intelligent.",
      pauseLabel: "Mettre en pause l'animation",
    },
    marquee: {
      items: [
        "Galaxy Watch Wear OS",
        "Apple Watch watchOS",
        "Android Smartphone",
        "iPhone iOS",
        "Aladhan 35 jours hors-ligne",
        "Zikiri Meter 33/33/33",
        "Réveil post-prière",
        "Coran & Jeûne Android",
      ],
      pauseLabel: "Mettre en pause le bandeau",
    },
    demo: {
      h2: "Simulateur Zikiri Meter",
      h2Muted: "sur montre",
      lead: "Basculez entre Galaxy Watch et Apple Watch, simulez un tap du doigt et observez la synchronisation vers le téléphone.",
      linkText: "Installer les APK",
      watchGalaxy: "Galaxy Watch (Wear OS)",
      watchApple: "Apple Watch (watchOS)",
      tabPrayer: "Prières",
      tabZikr: "Zikiri",
      tabWake: "Réveil",
      nextPrayerLabel: "Prochaine prière",
      nextPrayerName: "Dhuhr",
      nextPrayerTime: "12:47",
      countdownPrefix: "Dans 01h 18m",
      cityLabel: "Paris, France · GPS",
      syncStatus: "Montre synchronisée",
      tapButton: "Simuler un tap",
      resetButton: "Réinitialiser",
      sensitivityLabel: "Sensibilité capteur",
      cycleLabel: "Cycle 33 / 33 / 33",
      wakeTitle: "Réveil post-prière",
      wakeDesc: "Sonnerie armée +20 min après Fajr si sommeil détecté.",
      wakeOffset: "+20 min · Actif",
      phoneTitle: "Compagnon Art Zikr",
      phoneSub: "Calendrier 35 jours & historique des sessions",
      sessionsTitle: "Dernières sessions montre",
    },
    zikiri: {
      h2: "Comptez votre Zikr",
      h2Muted: "sans toucher l'écran",
      lead: "L'accéléromètre et le gyroscope de la montre détectent l'impulsion courte du doigt tout en ignorant les mouvements du poignet.",
      cards: [
        {
          title: "Filtrer les gestes sur la montre",
          body: "Une impulsion de 160 ms maximum avec anti-rebond de 280 ms évite les faux comptages en marchant.",
        },
        {
          title: "Régler la sensibilité Zikiri (1–100 %)",
          body: "Adaptez le seuil directement sur la montre ou depuis les réglages du téléphone selon votre geste.",
        },
        {
          title: "Enchaîner les cycles Zikiri 33/33/33",
          body: "Une double vibration marque la fin de chaque série : SubhanAllah, Alhamdulillah, Allahu Akbar.",
        },
        {
          title: "Synchroniser les sessions hors-ligne",
          body: "Si le téléphone est hors de portée, la montre stocke les sessions en file locale et les transfère plus tard.",
        },
      ],
    },
    watches: {
      h2: "Un pont natif entre",
      h2Muted: "téléphone et montre",
      lead: "Wearable Data Layer sur Android et WatchConnectivity sur iOS gardent les horaires, le Zikr, le réveil et les complications à jour.",
      features: [
        {
          title: "Réveil intelligent après la prière",
          body: "La montre surveille l'immobilité nocturne et déclenche l'alarme configurable (+20 min par défaut) après la prière choisie.",
        },
        {
          title: "Tuiles Wear OS et widgets WatchKit",
          body: "Affichez la prochaine prière et le compte à rebours directement sur le cadran en circulaire, rectangulaire ou inline.",
        },
        {
          title: "Lecteur Coran et suivi du jeûne Android",
          body: "Sur Android et Wear OS, écoutez le Coran en boucle et recevez des alertes de jeûne synchronisées.",
        },
      ],
      diagramLabels: {
        center: "Art Zikr Sync",
        nodes: [
          "Aladhan 35j",
          "Galaxy Watch",
          "Apple Watch",
          "Zikiri Meter",
          "Réveil +20m",
        ],
      },
    },
    download: {
      h2: "Installer Art Zikr",
      h2Muted: "sur Android et Galaxy Watch",
      lead: "Téléchargez les paquets v1.0.0 pour smartphone Android et montre Wear OS. La fiche iOS + Apple Watch arrive prochainement.",
      phoneCard: {
        title: "Application Smartphone Android",
        meta: "Version 1.0.0 · APK Android",
        body: "Calcul Aladhan 35 jours, lecteur Coran, suivi du jeûne, réglages capteur et historique complet des sessions Zikiri.",
        button: "Télécharger l'APK",
      },
      watchCard: {
        title: "Application Galaxy Watch (Wear OS)",
        meta: "Version 1.0.0 · APK Wear OS",
        body: "Module autonome Kotlin/Compose : détection tap du doigt, tuile Prochaine Prière, complication cadran et réveil sommeil.",
        button: "Télécharger APK Montre",
      },
      storesNote:
        "Versions App Store (iPhone + Apple Watch watchOS) et Google Play Store en cours de préparation.",
      requirementsTitle: "Installation rapide",
      requirements: [
        "Android 8.0+ et Wear OS 3.0+ (Galaxy Watch 4, 5, 6, 7).",
        "Même identifiant d'application pour la synchronisation automatique.",
        "Activation du débogage sans fil ADB ou installation directe sur le téléphone.",
      ],
    },
    faq: {
      h2: "Questions",
      lead: "Détails techniques sur le fonctionnement hors-ligne, les capteurs et les montres compatibles.",
      contactLink: "Écrire à l'équipe",
      items: [
        {
          q: "Les horaires Aladhan fonctionnent-ils hors-ligne ?",
          a: "Oui. L'application télécharge 35 jours glissants depuis l'API Aladhan et les met en cache localement sur le téléphone et la montre.",
        },
        {
          q: "Quelles montres connectées sont compatibles ?",
          a: "Samsung Galaxy Watch sous Wear OS (testé sur Galaxy Watch 5) et Apple Watch sous watchOS (Widgets et WatchConnectivity).",
        },
        {
          q: "Le compteur Zikiri fonctionne-t-il écran éteint ?",
          a: "Oui. Sur Wear OS un service dédié maintient la détection active avec retour haptique, et sur watchOS une session Mindfulness assure le suivi.",
        },
        {
          q: "Ma position GPS reste-t-elle sur le téléphone ?",
          a: "Oui. Les coordonnées servent uniquement à calculer les horaires Aladhan localement ou vous pouvez saisir votre ville manuellement.",
        },
        {
          q: "Comment fonctionne le réveil après la prière ?",
          a: "Vous armez le réveil sur la montre. Si les capteurs détectent un état de sommeil après la prière choisie, la sonnerie se déclenche selon le délai réglé.",
        },
      ],
    },
    close: {
      h2: "Installer Art Zikr sur votre montre",
      sub: "Gratuit, sans publicité et hors-ligne pendant 35 jours.",
      cta: "Télécharger l'APK",
    },
    footer: {
      lede: "Horaires de prière Aladhan hors-ligne, Zikiri Meter par tap du doigt et réveil intelligent pour montre connectée.",
      colProduct: "Application",
      colPlatforms: "Plateformes",
      colResources: "Documentation",
      colContact: "Contact",
      copyright: "© 2026 Art Zikr. Tous droits réservés.",
      contactEmail: "contact@artzikr.example",
      platformsList: [
        "Android (APK)",
        "Galaxy Watch (Wear OS)",
        "iPhone (bientôt)",
        "Apple Watch (bientôt)",
      ],
    },
  },
  en: {
    lang: "en",
    dir: "ltr",
    skipLink: "Skip to content",
    meta: {
      title: "Art Zikr: Prayer times and Zikr for smartwatches",
      description:
        "35-day offline Aladhan prayer times, finger-tap Zikiri Meter and smart post-prayer wake alarm on Galaxy Watch, Apple Watch, Android and iOS.",
    },
    nav: {
      overview: "Overview",
      zikiri: "Zikiri Meter",
      watches: "Watches",
      download: "Download",
      faq: "Questions",
      cta: "Download the APK",
      menuLabel: "Menu",
      card1Title: "Finger-tap Zikiri Meter",
      card1Sub: "Hands-free counting with wrist filter",
      card2Title: "35-day Aladhan schedule",
      card2Sub: "GPS or manual city offline cache",
      card3Title: "Post-prayer wake alarm",
      card3Sub: "Sleep detection +20 min ring",
    },
    hero: {
      h1: "Prayer and Zikr on your watch",
      lead: "35 days of offline Aladhan prayer times and finger-tap Zikr counting on Galaxy Watch, Apple Watch, Android and iOS.",
      cta: "Download the APK",
      ariaCollage:
        "Preview of Art Zikr screens: next prayer Dhuhr, Zikiri Meter 33 of 33, and smart wake alarm.",
      pauseLabel: "Pause animation",
    },
    marquee: {
      items: [
        "Galaxy Watch Wear OS",
        "Apple Watch watchOS",
        "Android Smartphone",
        "iPhone iOS",
        "Aladhan 35-day offline",
        "Zikiri Meter 33/33/33",
        "Post-prayer alarm",
        "Quran & Fasting Android",
      ],
      pauseLabel: "Pause ticker",
    },
    demo: {
      h2: "Watch and phone in live sync.",
      h2Muted: "Test the Zikiri Meter here.",
      lead: "Switch between Galaxy Watch and Apple Watch, simulate a finger tap and see sessions sync to the companion phone.",
      linkText: "Get the APKs",
      watchGalaxy: "Galaxy Watch (Wear OS)",
      watchApple: "Apple Watch (watchOS)",
      tabPrayer: "Prayers",
      tabZikr: "Zikiri",
      tabWake: "Alarm",
      nextPrayerLabel: "Next prayer",
      nextPrayerName: "Dhuhr",
      nextPrayerTime: "12:47",
      countdownPrefix: "In 01h 18m",
      cityLabel: "Paris, France · GPS",
      syncStatus: "Watch synced",
      tapButton: "Simulate finger tap",
      resetButton: "Reset",
      sensitivityLabel: "Sensor sensitivity",
      cycleLabel: "Cycle 33 / 33 / 33",
      wakeTitle: "Post-prayer alarm",
      wakeDesc: "Armed to ring +20 min after Fajr when sleep is detected.",
      wakeOffset: "+20 min · Armed",
      phoneTitle: "Art Zikr Companion",
      phoneSub: "35-day calendar & synced session log",
      sessionsTitle: "Recent watch sessions",
    },
    zikiri: {
      h2: "Count your Zikr without touching the screen.",
      h2Muted: "Motion sensors isolate each finger tap.",
      lead: "The watch accelerometer and gyroscope detect short finger impulses while filtering out everyday wrist movement.",
      cards: [
        {
          title: "Filter out wrist movement",
          body: "A short 160 ms impulse window and 280 ms debounce prevent false counts while walking.",
        },
        {
          title: "Tune sensitivity from 1 to 100%",
          body: "Adjust the threshold directly on your watch or from phone settings to match your gesture.",
        },
        {
          title: "Run 33/33/33 Zikr cycles",
          body: "A distinct double haptic pulse marks the end of SubhanAllah, Alhamdulillah and Allahu Akbar.",
        },
        {
          title: "Queue sessions offline",
          body: "When your phone is out of reach, the watch stores completed sessions locally and syncs later.",
        },
      ],
    },
    watches: {
      h2: "A native bridge between phone and watch.",
      h2Muted: "Wear OS and watchOS ready.",
      lead: "Wearable Data Layer on Android and WatchConnectivity on iOS keep prayer times, Zikr config, alarms and watch face widgets aligned.",
      features: [
        {
          title: "Smart post-prayer wake alarm",
          body: "The watch monitors stillness at night and triggers a configurable alarm (+20 min default) after the selected prayer.",
        },
        {
          title: "Wear OS tiles and WatchKit widgets",
          body: "See the next prayer and live countdown right on your watch face in circular, rectangular or inline layouts.",
        },
        {
          title: "Quran player and fasting alerts",
          body: "On Android and Wear OS, loop Quran audio recitation and receive synced fasting reminders.",
        },
      ],
      diagramLabels: {
        center: "Art Zikr Sync",
        nodes: [
          "Aladhan 35d",
          "Galaxy Watch",
          "Apple Watch",
          "Zikiri Meter",
          "Alarm +20m",
        ],
      },
    },
    download: {
      h2: "Install Art Zikr on Android and Galaxy Watch.",
      h2Muted: "App Store and Google Play coming soon.",
      lead: "Download the v1.0.0 packages for Android smartphone and Wear OS smartwatch. iOS and Apple Watch store release is upcoming.",
      phoneCard: {
        title: "Android Smartphone App",
        meta: "Version 1.0.0 · Android APK",
        body: "35-day Aladhan schedule, Quran audio loop, fasting plan, sensor settings and full Zikiri session history.",
        button: "Download the APK",
      },
      watchCard: {
        title: "Galaxy Watch App (Wear OS)",
        meta: "Version 1.0.0 · Wear OS APK",
        body: "Native Kotlin/Compose module: finger-tap detection, Next Prayer tile, watch face complication and sleep alarm.",
        button: "Download Watch APK",
      },
      storesNote:
        "App Store (iPhone + Apple Watch watchOS) and Google Play Store builds are in preparation.",
      requirementsTitle: "Quick setup",
      requirements: [
        "Android 8.0+ and Wear OS 3.0+ (Galaxy Watch 4, 5, 6, 7).",
        "Shared application ID ensures automatic watch-to-phone sync.",
        "Install via wireless ADB on the watch or directly on your phone.",
      ],
    },
    faq: {
      h2: "Questions",
      lead: "Technical details on offline caching, motion sensors and supported watches.",
      contactLink: "Email the team",
      items: [
        {
          q: "Do prayer times work without an internet connection?",
          a: "Yes. The app fetches 35 rolling days from the Aladhan API and caches them locally on both phone and watch.",
        },
        {
          q: "Which smartwatches are supported?",
          a: "Samsung Galaxy Watch on Wear OS (tested on Galaxy Watch 5) and Apple Watch on watchOS with WidgetKit complications.",
        },
        {
          q: "Does the finger-tap counter work with the screen off?",
          a: "Yes. Wear OS runs a dedicated foreground service with haptics, and watchOS uses a Mindfulness extended runtime session.",
        },
        {
          q: "Is my GPS location sent to any tracking server?",
          a: "No. Coordinates are only used to compute Aladhan prayer times, or you can enter any city manually.",
        },
        {
          q: "How does the post-prayer wake alarm work?",
          a: "Arm the alarm on your watch. If motion sensors detect sleep after the chosen prayer, the alarm rings after your configured delay.",
        },
      ],
    },
    close: {
      h2: "Install Art Zikr on your watch",
      sub: "Free, ad-free and offline for 35 days.",
      cta: "Download the APK",
    },
    footer: {
      lede: "Offline Aladhan prayer times, finger-tap Zikiri Meter and smart wake alarm for smartwatches.",
      colProduct: "Product",
      colPlatforms: "Platforms",
      colResources: "Resources",
      colContact: "Contact",
      copyright: "© 2026 Art Zikr. All rights reserved.",
      contactEmail: "contact@artzikr.example",
      platformsList: [
        "Android (APK)",
        "Galaxy Watch (Wear OS)",
        "iPhone (soon)",
        "Apple Watch (soon)",
      ],
    },
  },
  ar: {
    lang: "ar",
    dir: "rtl",
    skipLink: "انتقل إلى المحتوى",
    meta: {
      title: "Art Zikr: مواقيت الصلاة والذكر للساعات الذكية",
      description:
        "مواقيت الأذان لـ 35 يوماً دون اتصال، عدّاد الذكر بنقر الإصبع ومنبّه ذكي بعد الصلاة على Galaxy Watch وApple Watch وAndroid وiOS.",
    },
    nav: {
      overview: "نظرة عامة",
      zikiri: "عدّاد الذكر",
      watches: "الساعات",
      download: "تحميل",
      faq: "الأسئلة",
      cta: "تحميل ملف APK",
      menuLabel: "القائمة",
      card1Title: "عدّاد الذكر بنقر الإصبع",
      card1Sub: "تسبيح بدون لمس الشاشة مع فلتر المعصم",
      card2Title: "مواقيت الأذان لـ 35 يوماً",
      card2Sub: "تحديد GPS أو المدينة دون إنترنت",
      card3Title: "منبّه ذكي بعد الصلاة",
      card3Sub: "استشعار النوم والتنبيه بعد 20 دقيقة",
    },
    hero: {
      h1: "مواقيت الصلاة والذكر على ساعتك",
      lead: "مواقيت الأذان لـ 35 يوماً دون اتصال وعدّاد ذكر بنقر الإصبع على Galaxy Watch وApple Watch وAndroid وiOS.",
      cta: "تحميل ملف APK",
      ariaCollage:
        "معاينة شاشات Art Zikr: صلاة الظهر القادمة، عدّاد الذكر 33 من 33، والمنبّه الذكي.",
      pauseLabel: "إيقاف الحركة مؤقتاً",
    },
    marquee: {
      items: [
        "Galaxy Watch Wear OS",
        "Apple Watch watchOS",
        "هواتف Android",
        "هواتف iPhone iOS",
        "مواقيت الأذان 35 يوماً",
        "عدّاد الذكر 33/33/33",
        "منبّه بعد الصلاة",
        "القرآن والصيام على Android",
      ],
      pauseLabel: "إيقاف الشريط",
    },
    demo: {
      h2: "الساعة والهاتف في تزامن مباشر.",
      h2Muted: "جرّب عدّاد الذكر هنا.",
      lead: "بدّل بين Galaxy Watch وApple Watch، جرّب نقرة الإصبع وشاهد المزامنة الفورية مع الهاتف.",
      linkText: "تحميل ملفات APK",
      watchGalaxy: "Galaxy Watch (Wear OS)",
      watchApple: "Apple Watch (watchOS)",
      tabPrayer: "الصلاة",
      tabZikr: "الذكر",
      tabWake: "المنبّه",
      nextPrayerLabel: "الصلاة القادمة",
      nextPrayerName: "الظهر",
      nextPrayerTime: "12:47",
      countdownPrefix: "بعد 01 س 18 د",
      cityLabel: "باريس · GPS",
      syncStatus: "الساعة متزامنة",
      tapButton: "محاكاة نقرة إصبع",
      resetButton: "إعادة ضبط",
      sensitivityLabel: "حساسية المستشعر",
      cycleLabel: "دورة 33 / 33 / 33",
      wakeTitle: "منبّه ما بعد الصلاة",
      wakeDesc: "ينطلق بعد الفجر بـ 20 دقيقة عند استشعار النوم.",
      wakeOffset: "+20 دقيقة · مفعّل",
      phoneTitle: "تطبيق Art Zikr للهاتف",
      phoneSub: "تقويم 35 يوماً وسجل الجلسات",
      sessionsTitle: "أحدث جلسات الساعة",
    },
    zikiri: {
      h2: "سبّح دون لمس الشاشة.",
      h2Muted: "المستشعرات تعزل نقرة الإصبع.",
      lead: "يلتقط مقياس التسارع والجيروسكوب نبضة الإصبع القصيرة مع تجاهل حركات المعصم اليومية.",
      cards: [
        {
          title: "عزل حركات المعصم",
          body: "نافذة نبض قصيرة 160 مللي ثانية ومانع ارتداد 280 مللي ثانية تمنع العدّ الخاطئ أثناء المشي.",
        },
        {
          title: "ضبط الحساسية من 1 إلى 100%",
          body: "عدّل حساسية المستشعر مباشرة من الساعة أو من إعدادات الهاتف حسب طريقة النقر.",
        },
        {
          title: "دورات تسبيح 33/33/33",
          body: "اهتزاز مزدوج يميّز نهاية كل دورة: سبحان الله، الحمد لله، الله أكبر.",
        },
        {
          title: "حفظ الجلسات دون اتصال",
          body: "عند ابتعاد الهاتف، تحفظ الساعة الجلسات محلياً وترسلها فور عودة الاتصال.",
        },
      ],
    },
    watches: {
      h2: "جسر أصلي بين الهاتف والساعة.",
      h2Muted: "يدعم Wear OS وwatchOS.",
      lead: "تعمل تقنية Wearable Data Layer على Android وWatchConnectivity على iOS لمزامنة المواقيت والذكر والمنبّه.",
      features: [
        {
          title: "منبّه ذكي بعد الصلاة",
          body: "تراقب الساعة السكون الليلي وتُطلق المنبّه القابل للتخصيص (+20 دقيقة افتراضياً) بعد الصلاة المختارة.",
        },
        {
          title: "بطاقات Wear OS وودجات WatchKit",
          body: "اعرض الصلاة القادمة والعد التنازلي مباشرة على واجهة الساعة بأحجام متعددة.",
        },
        {
          title: "القرآن الكريم وتنبيهات الصيام",
          body: "على Android وWear OS، استمع للقرآن بتكرار تلقائي وتلقَّ تنبيهات الصيام المتزامنة.",
        },
      ],
      diagramLabels: {
        center: "مزامنة Art Zikr",
        nodes: [
          "الأذان 35 يوماً",
          "Galaxy Watch",
          "Apple Watch",
          "عدّاد الذكر",
          "منبّه +20 د",
        ],
      },
    },
    download: {
      h2: "ثبّت Art Zikr على Android وGalaxy Watch.",
      h2Muted: "App Store وGoogle Play قريباً.",
      lead: "حمّل حزم الإصدار 1.0.0 لهواتف Android وساعات Wear OS. إصدار iOS وApple Watch قادم قريباً.",
      phoneCard: {
        title: "تطبيق الهاتف Android",
        meta: "الإصدار 1.0.0 · ملف APK",
        body: "مواقيت الأذان لـ 35 يوماً، مشغّل القرآن، متابعة الصيام، ضبط المستشعر وسجل الذكر الكامل.",
        button: "تحميل ملف APK",
      },
      watchCard: {
        title: "تطبيق ساعة Galaxy Watch",
        meta: "الإصدار 1.0.0 · Wear OS APK",
        body: "تطبيق Kotlin/Compose أصلي: عدّاد نقر الإصبع، بطاقة الصلاة القادمة ومنبّه النوم.",
        button: "تحميل APK الساعة",
      },
      storesNote:
        "إصدارات App Store (iPhone وApple Watch) وGoogle Play Store قيد التحضير.",
      requirementsTitle: "متطلبات التثبيت",
      requirements: [
        "نظام Android 8.0+ وساعات Wear OS 3.0+ (Galaxy Watch 4, 5, 6, 7).",
        "معرّف تطبيق موحّد يضمن المزامنة التلقائية بين الهاتف والساعة.",
        "التثبيت المباشر على الهاتف وعبر ADB اللاسلكي على الساعة.",
      ],
    },
    faq: {
      h2: "الأسئلة الشائعة",
      lead: "تفاصيل تقنية حول العمل دون اتصال والمستشعرات والساعات المدعومة.",
      contactLink: "راسل الفريق",
      items: [
        {
          q: "هل تعمل مواقيت الصلاة دون إنترنت؟",
          a: "نعم. يحمّل التطبيق 35 يوماً من مواقيت Aladhan ويخزّنها محلياً على الهاتف والساعة.",
        },
        {
          q: "ما هي الساعات الذكية المدعومة؟",
          a: "ساعات Samsung Galaxy Watch بنظام Wear OS وساعات Apple Watch بنظام watchOS.",
        },
        {
          q: "هل يعمل عدّاد النقر عند إطفاء الشاشة؟",
          a: "نعم. يستخدم Wear OS خدمة خلفية مخصصة مع اهتزاز، ويستخدم watchOS جلسة Mindfulness.",
        },
        {
          q: "هل يتم إرسال موقعي الجغرافي لأي خادم تتبع؟",
          a: "لا. تُستخدم الإحداثيات فقط لحساب مواقيت Aladhan أو يمكنك إدخال اسم مدينتك يدوياً.",
        },
        {
          q: "كيف يعمل المنبّه بعد الصلاة؟",
          a: "قم بتفعيل المنبّه على الساعة، وإذا رصدت المستشعرات حالة نوم بعد الصلاة المختارة ينطلق التنبيه تلقائياً.",
        },
      ],
    },
    close: {
      h2: "ثبّت Art Zikr على ساعتك الآن",
      sub: "مجاني، بدون إعلانات ويعمل دون اتصال لـ 35 يوماً.",
      cta: "تحميل ملف APK",
    },
    footer: {
      lede: "مواقيت الأذان دون اتصال، عدّاد الذكر بنقر الإصبع ومنبّه ذكي للساعات الذكية.",
      colProduct: "التطبيق",
      colPlatforms: "المنصات",
      colResources: "المصادر",
      colContact: "التواصل",
      copyright: "© 2026 Art Zikr. جميع الحقوق محفوظة.",
      contactEmail: "contact@artzikr.example",
      platformsList: [
        "Android (APK)",
        "Galaxy Watch (Wear OS)",
        "iPhone (قريباً)",
        "Apple Watch (قريباً)",
      ],
    },
  },
};
