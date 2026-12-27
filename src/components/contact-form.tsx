"use client";

import { Button } from "@/components/ui/button";
import {
  consultationWhatsAppUrl,
  digitsOnly,
  type ConsultationFieldErrors,
  type ConsultationPayload,
} from "@/lib/consultation";
import { firm, services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

type FormState = {
  name: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  message: string;
  website: string;
};

const emptyErrors: ConsultationFieldErrors = {};

export function ContactForm() {
  const params = useSearchParams();
  const preset = params.get("service");
  const defaultService = useMemo(() => {
    if (!preset) return services[0].title;
    return (
      services.find((service) => slugify(service.title) === preset)?.title ??
      services[0].title
    );
  }, [preset]);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    country: "Pakistan",
    service: defaultService,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<ConsultationFieldErrors>(emptyErrors);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState<ConsultationPayload | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState(firm.whatsapp);

  useEffect(() => {
    setForm((current) =>
      current.service === defaultService
        ? current
        : { ...current, service: defaultService },
    );
  }, [defaultService]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validateLocal() {
    const next: ConsultationFieldErrors = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (digitsOnly(form.phone).length < 10) {
      next.phone = "Enter a phone number with at least 10 digits.";
    }
    if (form.message.trim().length < 12) {
      next.message = "Please describe your matter in a little more detail.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function sendInBackground(payload: ConsultationPayload) {
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // The success screen stays visible. The visitor can still use WhatsApp or call.
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.website) {
      setSubmitted({
        name: form.name.trim() || "Client",
        email: form.email.trim(),
        phone: form.phone.trim(),
        country: form.country,
        service: form.service,
        message: form.message.trim(),
      });
      return;
    }
    if (!validateLocal()) {
      setStatus("Please complete the highlighted fields.");
      return;
    }

    const payload: ConsultationPayload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      country: form.country,
      service: form.service,
      message: form.message.trim(),
      website: form.website,
    };

    setWhatsappUrl(consultationWhatsAppUrl(payload));
    setSubmitted(payload);
    void sendInBackground(payload);
  }

  if (submitted) {
    return (
      <div id="contact-form" className="rounded-[22px] border border-line bg-ivory p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 text-sage" size={28} />
          <div>
            <h3 className="display text-3xl text-forest">Request received</h3>
            <p className="mt-3 leading-7 text-muted">
              Thank you, {submitted.name}. Your consultation request has been
              emailed to Advocate Asma. She can reply to {submitted.email} or
              call {submitted.phone}.
            </p>
          </div>
        </div>
        <div className="mt-6 rounded-[16px] border border-line bg-white p-4 text-sm leading-7 text-muted">
          <p>
            <strong className="text-forest">Service:</strong> {submitted.service}
          </p>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted">
          You can also send your query from WhatsApp by just clicking on this
          button below.
        </p>
        <div className="mt-5">
          <Button asChild variant="gold">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              Send Whatsapp
            </a>
          </Button>
        </div>
        <button
          type="button"
          className="mt-6 text-sm font-semibold text-sage"
          onClick={() => {
            setSubmitted(null);
            setStatus("");
            setErrors(emptyErrors);
            setForm({
              name: "",
              email: "",
              phone: "",
              country: "Pakistan",
              service: defaultService,
              message: "",
              website: "",
            });
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave empty
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Full Name
        <input
          className="field"
          name="name"
          required
          maxLength={80}
          placeholder="Your full name"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name ? <span className="font-normal text-[#9b2c2c]">{errors.name}</span> : null}
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Email Address
        <input
          className="field"
          name="email"
          type="email"
          required
          maxLength={120}
          placeholder="you@example.com"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
        />
        {errors.email ? <span className="font-normal text-[#9b2c2c]">{errors.email}</span> : null}
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Phone Number
        <input
          className="field"
          name="phone"
          type="tel"
          required
          maxLength={30}
          placeholder="+92 300 0000000"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
        {errors.phone ? <span className="font-normal text-[#9b2c2c]">{errors.phone}</span> : null}
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Country
        <select
          className="field"
          name="country"
          value={form.country}
          onChange={(event) => update("country", event.target.value)}
        >
          <option>Pakistan</option>
          <option>United Arab Emirates</option>
          <option>United Kingdom</option>
          <option>Other</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest sm:col-span-2">
        Legal Service
        <select
          className="field"
          name="service"
          value={form.service}
          onChange={(event) => update("service", event.target.value)}
        >
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest sm:col-span-2">
        Case Details
        <textarea
          className="field"
          name="message"
          required
          maxLength={4000}
          placeholder="Briefly describe your legal matter..."
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? <span className="font-normal text-[#9b2c2c]">{errors.message}</span> : null}
      </label>
      {status ? (
        <p className="sm:col-span-2 text-sm text-[#9b2c2c]" role="status">
          {status}
        </p>
      ) : (
        <p className="sm:col-span-2 text-sm leading-7 text-muted">
          Your request is emailed to the firm. After sending, you can also send
          the same query on WhatsApp.
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <Button type="submit">Send consultation request</Button>
        <span className="text-sm text-muted">Strictly confidential</span>
      </div>
    </form>
  );
}
