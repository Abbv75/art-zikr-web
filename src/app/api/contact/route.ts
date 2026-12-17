import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  topic?: string;
  device?: string;
  name?: string;
  email?: string;
  message?: string;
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
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();
    const lang = (body.lang || "fr").trim();

    if (!topic || !device || !name || !email || !message) {
      return NextResponse.json(
        { error: "Tous les champs requis doivent être remplis." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Adresse email invalide." },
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
      auth: {
        user,
        pass,
      },
      tls:
        process.env.MAIL_ENCRYPTION === "tls"
          ? { rejectUnauthorized: false }
          : undefined,
    });

    const subject = `[Art Zikr] ${topic} — ${name}`;
    const text = [
      `Nouvelle demande Art Zikr (${lang.toUpperCase()})`,
      `----------------------------------------`,
      `Objectif    : ${topic}`,
      `Équipement  : ${device}`,
      `Nom         : ${name}`,
      `Email       : ${email}`,
      ``,
      `Message :`,
      message,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#f4f8f5; padding:28px; color:#0b281b;">
        <div style="max-width:580px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid rgba(11,40,27,0.12); overflow:hidden;">
          <div style="background:#0b281b; color:#f4f8f5; padding:22px 26px;">
            <div style="font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#e0b854; font-weight:600;">Art Zikr · Onboarding Contact</div>
            <h2 style="margin:6px 0 0; font-size:20px;">${escapeHtml(topic)}</h2>
          </div>
          <div style="padding:24px 26px; font-size:15px; line-height:1.6;">
            <table style="width:100%; border-collapse:collapse; margin-bottom:18px;">
              <tr>
                <td style="padding:8px 0; color:#4c6e5c; width:130px;"><strong>Nom</strong></td>
                <td style="padding:8px 0;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4c6e5c;"><strong>Email</strong></td>
                <td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#8c6610;">${escapeHtml(email)}</a></td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4c6e5c;"><strong>Équipement</strong></td>
                <td style="padding:8px 0;">${escapeHtml(device)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4c6e5c;"><strong>Langue</strong></td>
                <td style="padding:8px 0;">${escapeHtml(lang.toUpperCase())}</td>
              </tr>
            </table>
            <div style="background:#f4f8f5; border-left:3px solid #c99a2e; padding:14px 16px; border-radius:8px; white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${fromName}" <${fromAddress}>`,
      to: toAddress,
      replyTo: `"${name}" <${email}>`,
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
