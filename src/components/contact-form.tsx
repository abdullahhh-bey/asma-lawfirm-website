"use client";

import { Button } from "@/components/ui/button";
import { firm, services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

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
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") || "")) return;
    if (!form.reportValidity()) {
      setError(true);
      setStatus("Please complete the highlighted fields.");
      return;
    }
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10) {
      setError(true);
      setStatus("Enter a phone number with at least 10 digits.");
      return;
    }

    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Country: ${data.get("country")}`,
      `Service: ${data.get("service")}`,
      `Subject: ${data.get("subject")}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");

    window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(
      String(data.get("subject") || "Consultation request"),
    )}&body=${encodeURIComponent(body)}`;
    setError(false);
    setStatus("Your email app should open with the consultation details. Press Send to deliver your message.");
  }

  return (
    <form id="contact-form" onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="hidden" aria-hidden="true">
        <label>
          Leave empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-forest sm:col-span-2">
        Subject
        <input className="field" name="subject" required maxLength={120} />
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Full Name
        <input className="field" name="name" required placeholder="Your full name" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Email Address
        <input className="field" name="email" type="email" required placeholder="you@example.com" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Phone Number
        <input className="field" name="phone" type="tel" required placeholder="+92 300 0000000" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest">
        Country
        <select className="field" name="country" defaultValue="Pakistan">
          <option>Pakistan</option>
          <option>United Arab Emirates</option>
          <option>United Kingdom</option>
          <option>Other</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-forest sm:col-span-2">
        Legal Service
        <select className="field" name="service" defaultValue={defaultService}>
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
          placeholder="Briefly describe your legal matter..."
        />
      </label>
      {status ? (
        <p className={`sm:col-span-2 text-sm ${error ? "text-[#9b2c2c]" : "text-forest"}`} role="status">
          {status}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <Button type="submit">Send consultation request</Button>
        <span className="text-sm text-muted">Strictly confidential</span>
      </div>
    </form>
  );
}
