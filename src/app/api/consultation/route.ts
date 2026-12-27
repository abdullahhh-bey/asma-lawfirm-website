import {
  consultationEmailHtml,
  consultationEmailSubject,
  consultationEmailText,
  consultationWhatsAppUrl,
  parseConsultation,
  type ConsultationPayload,
} from "@/lib/consultation";
import { siteUrl } from "@/lib/seo";
import { firm } from "@/lib/site";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

export const maxDuration = 30;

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

function requestSiteUrl(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) return origin.replace(/\/$/, "");
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;
  return siteUrl;
}

function inboxAddress() {
  return process.env.CONSULTATION_TO_EMAIL || firm.email;
}

async function sendWithResend(data: ConsultationPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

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
      to: [inboxAddress()],
      reply_to: data.email,
      subject: consultationEmailSubject(data),
      text: consultationEmailText(data),
      html: consultationEmailHtml(data),
    }),
    signal: AbortSignal.timeout(12000),
  });

  return response.ok;
}

async function sendWithFlowForm(data: ConsultationPayload) {
  const response = await fetch(
    `https://flowform.to/${inboxAddress()}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        country: data.country,
        service: data.service,
        message: consultationEmailText(data),
        _subject: consultationEmailSubject(data),
        _gotcha: "",
      }),
      signal: AbortSignal.timeout(15000),
    },
  );

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;

  return result?.success === true || result?.success === "true";
}

async function sendWithFormSubmit(data: ConsultationPayload, pageUrl: string) {
  const response = await fetch(
    `https://formsubmit.co/ajax/${inboxAddress()}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: new URL(pageUrl).origin,
        Referer: pageUrl,
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        country: data.country,
        service: data.service,
        message: consultationEmailText(data),
        _subject: consultationEmailSubject(data),
        _replyto: data.email,
        _template: "table",
        _captcha: "false",
        _url: pageUrl,
      }),
      signal: AbortSignal.timeout(12000),
    },
  );

  const result = (await response.json().catch(() => null)) as
    | { success?: string | boolean; message?: string }
    | null;

  return result?.success === true || result?.success === "true";
}

async function deliverConsultation(data: ConsultationPayload, pageUrl: string) {
  if (process.env.RESEND_API_KEY) {
    try {
      if (await sendWithResend(data)) return true;
    } catch (error) {
      console.error("Resend consultation delivery failed", error);
    }
  }

  try {
    if (await sendWithFlowForm(data)) return true;
  } catch (error) {
    console.error("FlowForm consultation delivery failed", error);
  }

  try {
    if (await sendWithFormSubmit(data, pageUrl)) return true;
  } catch (error) {
    console.error("FormSubmit consultation delivery failed", error);
  }

  return false;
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
  const pageUrl = `${requestSiteUrl(request)}/contact`;
  const emailed = await deliverConsultation(parsed.data, pageUrl);

  if (!emailed) {
    console.error("Consultation email was not delivered", inboxAddress());
  }

  return Response.json({
    ok: true,
    emailed,
    whatsappUrl,
    phoneHref: firm.phoneHref,
  });
}
