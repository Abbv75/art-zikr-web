import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Art Zikr : Prière et Zikiri pour montre connectée",
  description:
    "Horaires Aladhan hors-ligne sur 35 jours, compteur Zikiri par tap du doigt et réveil intelligent sur Galaxy Watch, Apple Watch, Android et iOS.",
  openGraph: {
    type: "website",
    title: "Art Zikr : Prière et Zikiri pour montre connectée",
    description:
      "Horaires Aladhan hors-ligne sur 35 jours, compteur Zikiri par tap du doigt et réveil intelligent sur Galaxy Watch, Apple Watch, Android et iOS.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" dir="ltr">
      <head>
        <meta name="theme-color" content="#f4f2ea" />
        <link rel="icon" href="favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Reem+Kufi:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
