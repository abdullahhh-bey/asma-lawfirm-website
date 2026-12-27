import { firm, services } from "@/lib/site";

export type ConsultationPayload = {
  name: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  message: string;
  website?: string;
};

export type ConsultationFieldErrors = Partial<
  Record<keyof Omit<ConsultationPayload, "website">, string>
>;

const COUNTRIES = new Set<string>([
  "Pakistan",
  "United Arab Emirates",
  "United Kingdom",
  "Other",
]);

const SERVICE_TITLES = new Set<string>(services.map((service) => service.title));

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function sanitizeText(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function sanitizeMessage(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

export function parseConsultation(input: unknown): {
  data?: ConsultationPayload;
  errors?: ConsultationFieldErrors;
  honeypot?: boolean;
} {
  const raw = (input ?? {}) as Record<string, unknown>;
  if (sanitizeText(raw.website, 80)) {
    return { honeypot: true };
  }

  const data: ConsultationPayload = {
    name: sanitizeText(raw.name, 80),
    email: sanitizeText(raw.email, 120).toLowerCase(),
    phone: sanitizeText(raw.phone, 30),
    country: sanitizeText(raw.country, 40),
    service: sanitizeText(raw.service, 80),
    message: sanitizeMessage(raw.message, 4000),
  };

  const errors: ConsultationFieldErrors = {};
  if (data.name.length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (digitsOnly(data.phone).length < 10) {
    errors.phone = "Enter a phone number with at least 10 digits.";
  }
  if (!COUNTRIES.has(data.country)) errors.country = "Select a country.";
  if (!SERVICE_TITLES.has(data.service)) {
    errors.service = "Select a legal service.";
  }
  if (data.message.length < 12) {
    errors.message = "Please describe your matter in a little more detail.";
  }

  if (Object.keys(errors).length) return { errors };
  return { data };
}

export function consultationWhatsAppUrl(data: ConsultationPayload) {
  const text = [
    "Hello Asma Law Associates, I submitted a consultation request on the website.",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Country: ${data.country}`,
    `Service: ${data.service}`,
    "",
    data.message,
  ].join("\n");

  return `https://wa.me/923006622189?text=${encodeURIComponent(text)}`;
}

export function consultationEmailSubject(data: ConsultationPayload) {
  return `Consultation: ${data.service} — ${data.name}`;
}

export function consultationEmailText(data: ConsultationPayload) {
  return [
    "New consultation request from the Asma Law Associates website.",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Country: ${data.country}`,
    `Service: ${data.service}`,
    "",
    "Case details:",
    data.message,
    "",
    `Reply to the client: ${data.email}`,
    `Call the client: ${data.phone}`,
    `WhatsApp the firm: ${firm.whatsapp}`,
  ].join("\n");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function consultationEmailHtml(data: ConsultationPayload) {
  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Country", data.country],
    ["Service", data.service],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #d5ddd8;color:#4d5a55;width:120px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #d5ddd8;color:#111e1a;"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;background:#f6f3ec;font-family:Segoe UI,Arial,sans-serif;color:#111e1a;">
    <div style="max-width:640px;margin:24px auto;background:#ffffff;border:1px solid #d5ddd8;border-radius:16px;overflow:hidden;">
      <div style="background:#003426;color:#f7f4ee;padding:20px 24px;">
        <p style="margin:0;letter-spacing:0.16em;text-transform:uppercase;font-size:12px;color:#e5c284;">Asma Law Associates</p>
        <h1 style="margin:8px 0 0;font-size:24px;font-weight:600;">New consultation request</h1>
      </div>
      <div style="padding:20px 24px;">
        <p style="margin:0 0 16px;">A client submitted the website form. Reply to this email to answer them directly.</p>
        <table style="width:100%;border-collapse:collapse;">${rows}</table>
        <p style="margin:20px 0 8px;color:#4d5a55;">Case details</p>
        <p style="margin:0;white-space:pre-wrap;line-height:1.6;">${escapeHtml(data.message)}</p>
        <p style="margin:24px 0 0;">
          <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;background:#003426;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:999px;">Reply by email</a>
          <a href="tel:${escapeHtml(data.phone)}" style="display:inline-block;margin-left:8px;background:#c4a46a;color:#021910;text-decoration:none;padding:10px 16px;border-radius:999px;">Call client</a>
        </p>
      </div>
    </div>
  </body>
</html>`;
}
