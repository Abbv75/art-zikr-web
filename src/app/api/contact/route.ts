import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  topic?: string;
  device?: string;
  name?: string;
  message?: string;
  channel?: "whatsapp" | "phone" | "email";
  contactValue?: string;
  lang?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const topic = (body.topic || "").trim();
    const device = (body.device || "").trim();
    const name = (body.name || "").trim();
    const message = (body.message || "").trim();
    const channel = body.channel;
    const contactValue = (body.contactValue || "").trim();
    const lang = (body.lang || "fr").trim();

    if (!topic || !device || !name || !message || !channel || !contactValue) {
      return NextResponse.json(
        { error: "Merci de compléter toutes les étapes avant d'envoyer." },
        { status: 400 }
      );
    }

    if (
      channel === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue)
    ) {
      return NextResponse.json(
        { error: "Veuillez saisir une adresse email valide." },
        { status: 400 }
      );
    }

    if (
      (channel === "whatsapp" || channel === "phone") &&
      contactValue.replace(/\D/g, "").length < 6
    ) {
      return NextResponse.json(
        { error: "Veuillez saisir un numéro de téléphone valide." },
        { status: 400 }
      );
    }

    const host = process.env.MAIL_HOST;
    const port = Number(process.env.MAIL_PORT || 587);
    const user = process.env.MAIL_USERNAME;
    const pass = process.env.MAIL_PASSWORD;
    const fromAddress = process.env.MAIL_FROM_ADDRESS || user;
    const fromName = process.env.MAIL_FROM_NAME || "Art Zikr";
    const toAddress = process.env.MAIL_TO_ADDRESS || fromAddress;
    const secure = port === 465;

    if (!host || !user || !pass || !toAddress) {
      return NextResponse.json(
        { error: "Configuration SMTP manquante sur le serveur." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      tls:
        process.env.MAIL_ENCRYPTION === "tls"
          ? { rejectUnauthorized: false }
          : undefined,
    });

    const channelLabel =
      channel === "whatsapp"
        ? "WhatsApp"
        : channel === "phone"
          ? "Téléphone"
          : "Email";

    const cleanDigits = contactValue.replace(/\D/g, "");
    const contactHref =
      channel === "email"
        ? `mailto:${contactValue}`
        : channel === "whatsapp"
          ? `https://wa.me/${cleanDigits}`
          : `tel:${contactValue.replace(/\s+/g, "")}`;

    const subject = `[Art Zikr] ${topic} — ${name} (${channelLabel})`;
    const text = [
      `Nouveau message depuis Art Zikr (${lang.toUpperCase()})`,
      `----------------------------------------`,
      `Besoin          : ${topic}`,
      `Équipement      : ${device}`,
      `Nom complet     : ${name}`,
      `Canal souhaité  : ${channelLabel}`,
      `Contact         : ${contactValue}`,
      ``,
      `Message :`,
      message,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#f4f2ea; padding:28px; color:#092418;">
        <div style="max-width:580px; margin:0 auto; background:#fbfaf5; border-radius:20px; border:1px solid rgba(196,151,50,0.4); overflow:hidden;">
          <div style="background:#092418; color:#f4f2ea; padding:22px 26px;">
            <div style="font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#dfc06c; font-weight:600;">Art Zikr · Onboarding Contact</div>
            <h2 style="margin:6px 0 0; font-size:20px;">${escapeHtml(topic)}</h2>
          </div>
          <div style="padding:24px 26px; font-size:15px; line-height:1.6;">
            <table style="width:100%; border-collapse:collapse; margin-bottom:18px;">
              <tr>
                <td style="padding:8px 0; color:#4b6859; width:140px;"><strong>Nom complet</strong></td>
                <td style="padding:8px 0;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4b6859;"><strong>Équipement</strong></td>
                <td style="padding:8px 0;">${escapeHtml(device)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4b6859;"><strong>Canal préféré</strong></td>
                <td style="padding:8px 0;">${escapeHtml(channelLabel)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4b6859;"><strong>Coordonnée</strong></td>
                <td style="padding:8px 0;"><a href="${escapeHtml(contactHref)}" style="color:#855f10; font-weight:600;">${escapeHtml(contactValue)}</a></td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4b6859;"><strong>Langue</strong></td>
                <td style="padding:8px 0;">${escapeHtml(lang.toUpperCase())}</td>
              </tr>
            </table>
            <div style="background:#ebe7d8; border-left:3px solid #c49732; padding:14px 16px; border-radius:12px; white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${fromName}" <${fromAddress}>`,
      to: toAddress,
      replyTo: channel === "email" ? `"${name}" <${contactValue}>` : undefined,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("SMTP send error:", err);
    return NextResponse.json(
      { error: "Impossible d'envoyer le message pour le moment. Réessayez plus tard." },
      { status: 500 }
    );
  }
}
