import {
  consultationEmailHtml,
  consultationEmailSubject,
  consultationEmailText,
  consultationWhatsAppUrl,
  parseConsultation,
  type ConsultationPayload,
} from "@/lib/consultation";
import { firm } from "@/lib/site";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 6;
const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function allowRequest(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function sendWithResend(data: ConsultationPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const to = process.env.CONSULTATION_TO_EMAIL || firm.email;
  const from =
    process.env.CONSULTATION_FROM_EMAIL ||
    "Asma Law Associates <beth.t@example.com>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: consultationEmailSubject(data),
      text: consultationEmailText(data),
      html: consultationEmailHtml(data),
    }),
    signal: AbortSignal.timeout(12000),
  });

  return response.ok;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json(
      { ok: false, error: "This consultation request was blocked." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "The consultation request could not be read." },
      { status: 400 },
    );
  }

  const parsed = parseConsultation(body);
  if (parsed.honeypot) {
    return Response.json({ ok: true, whatsappUrl: firm.whatsapp });
  }
  if (!parsed.data) {
    return Response.json(
      {
        ok: false,
        error: "Please complete the highlighted fields.",
        fields: parsed.errors,
      },
      { status: 400 },
    );
  }

  const ip = clientIp(request);
  if (!allowRequest(ip)) {
    return Response.json(
      {
        ok: false,
        error:
          "Too many requests were sent from this device. Please wait a few minutes, or call or WhatsApp the firm.",
      },
      { status: 429 },
    );
  }

  const whatsappUrl = consultationWhatsAppUrl(parsed.data);

  if (process.env.RESEND_API_KEY) {
    try {
      const emailed = await sendWithResend(parsed.data);
      if (emailed) {
        return Response.json({
          ok: true,
          emailed: true,
          whatsappUrl,
          phoneHref: firm.phoneHref,
        });
      }
    } catch (error) {
      console.error("Consultation email delivery failed", error);
    }
  }

  return Response.json({
    ok: true,
    emailed: false,
    channel: "browser",
    to: process.env.CONSULTATION_TO_EMAIL || firm.email,
    whatsappUrl,
    phoneHref: firm.phoneHref,
  });
}
