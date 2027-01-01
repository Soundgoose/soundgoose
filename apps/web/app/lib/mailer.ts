import nodemailer from "nodemailer";
import { EMAIL_LOGOMARK_LIGHT_BASE64 } from "./email-logo";
import {
  renderWelcomeArtistEmail,
  type WelcomeArtistEmailParams,
} from "./email-templates/welcome-artist";

export interface MailAttachment {
  filename: string;
  content: Buffer;
  cid?: string;
  contentType?: string;
}

export interface SendMailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

export interface EmailSendResult {
  success: boolean;
  provider?: "resend" | "smtp";
  messageId?: string;
  error?: string;
  timestamp: string;
}

interface MailConfig {
  fromAddress: string;
  fromName: string;
  fromHeader: string;
  resendApiKey: string | null;
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
  } | null;
}

export function getMailConfig(): MailConfig {
  const fromAddress = (
    process.env.EMAIL_FROM_ADDRESS?.trim() || "hello@soundgoose.com"
  ).replace(/[<>]/g, "");
  const fromName =
    process.env.EMAIL_FROM_NAME?.trim().replace(/"/g, "") ||
    "Hello from Soundgoose";
  const fromHeader = `"${fromName}" <${fromAddress}>`;

  const resendApiKey = process.env.RESEND_API_KEY?.trim() || null;

  const smtpUser = (
    process.env.PURELYMAIL_USER ||
    process.env.SMTP_USER ||
    ""
  ).trim();
  const smtpPass = (
    process.env.PURELYMAIL_PASSWORD ||
    process.env.SMTP_PASS ||
    ""
  ).trim();
  const smtpHost = (process.env.SMTP_HOST || "smtp.purelymail.com").trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  const smtp =
    smtpUser && smtpPass
      ? {
          host: smtpHost,
          port: Number.isFinite(smtpPort) ? smtpPort : 465,
          secure: (Number.isFinite(smtpPort) ? smtpPort : 465) === 465,
          user: smtpUser,
          pass: smtpPass,
        }
      : null;

  return { fromAddress, fromName, fromHeader, resendApiKey, smtp };
}

export function isMailerConfigured(): boolean {
  const config = getMailConfig();
  return Boolean(config.resendApiKey || config.smtp);
}

async function sendViaResend(
  config: MailConfig,
  input: SendMailInput,
  timestamp: string,
): Promise<EmailSendResult> {
  const attachments = input.attachments?.map((att) => ({
    filename: att.filename,
    content: att.content.toString("base64"),
    ...(att.contentType ? { content_type: att.contentType } : {}),
    ...(att.cid ? { content_id: att.cid } : {}),
  }));

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.fromHeader,
      to: [input.to],
      reply_to: input.replyTo ?? config.fromAddress,
      subject: input.subject,
      html: input.html,
      text: input.text,
      ...(attachments && attachments.length > 0 ? { attachments } : {}),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { id?: string };
  return {
    success: true,
    provider: "resend",
    messageId: data.id,
    timestamp,
  };
}

async function sendViaSmtp(
  config: MailConfig,
  input: SendMailInput,
  timestamp: string,
): Promise<EmailSendResult> {
  if (!config.smtp) {
    throw new Error("SMTP credentials are not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const info = await transporter.sendMail({
    from: config.fromHeader,
    replyTo: input.replyTo ?? config.fromAddress,
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html,
    attachments: input.attachments,
  });

  return {
    success: true,
    provider: "smtp",
    messageId: info.messageId,
    timestamp,
  };
}

/**
 * Sends a transactional email using whichever provider is configured:
 * 1. Resend REST API when RESEND_API_KEY is set
 * 2. Purelymail / generic SMTP via nodemailer when PURELYMAIL_USER/PASSWORD (or SMTP_USER/PASS) are set
 */
export async function sendMail(input: SendMailInput): Promise<EmailSendResult> {
  const timestamp = new Date().toISOString();
  const config = getMailConfig();

  if (!config.resendApiKey && !config.smtp) {
    const error =
      "Mail sender not configured. Set RESEND_API_KEY or PURELYMAIL_USER/PURELYMAIL_PASSWORD (or SMTP_USER/SMTP_PASS).";
    console.warn(`[Mailer] [${timestamp}] ${error}`);
    return { success: false, error, timestamp };
  }

  // Prefer SMTP (Purelymail) when explicitly set, or Resend when only RESEND_API_KEY is set
  const useResend = Boolean(config.resendApiKey && !config.smtp);

  try {
    const result = useResend
      ? await sendViaResend(config, input, timestamp)
      : await sendViaSmtp(config, input, timestamp);

    console.log(
      `[Mailer] [${timestamp}] Sent via ${result.provider} to ${input.to} (id: ${result.messageId ?? "n/a"})`,
    );
    return result;
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error(
      `[Mailer] [${timestamp}] Failed to send email to ${input.to}:`,
      errorMessage,
    );
    return {
      success: false,
      provider: useResend ? "resend" : "smtp",
      error: errorMessage,
      timestamp,
    };
  }
}

/**
 * Sends the branded welcome email to a newly signed-up artist.
 * Embeds the Soundgoose logomark as an inline CID attachment so it renders
 * reliably in Gmail/Apple Mail/Outlook and behind staging passcode gates.
 */
export async function sendWelcomeArtistEmail(
  toEmail: string,
  params: Omit<WelcomeArtistEmailParams, "logoSrc"> = {},
): Promise<EmailSendResult> {
  const siteUrl =
    params.siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://soundgoose.com";

  const { subject, html, text } = renderWelcomeArtistEmail({
    ...params,
    siteUrl,
    logoSrc: "cid:soundgoose-logo",
  });

  const logoBuffer = Buffer.from(EMAIL_LOGOMARK_LIGHT_BASE64, "base64");

  return sendMail({
    to: toEmail,
    subject,
    html,
    text,
    attachments: [
      {
        filename: "soundgoose-logo.png",
        content: logoBuffer,
        cid: "soundgoose-logo",
        contentType: "image/png",
      },
    ],
  });
}
