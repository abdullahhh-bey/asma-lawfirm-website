import { firm, nav, offices, services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import { Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 bg-forest-deep text-[#e5f4ee]">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl text-white">
            {firm.name}
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[#cfe4db]">
            A Pakistani law firm committed to integrity, professionalism and
            dedication.
          </p>
          <p className="mt-5 text-sm leading-7">
            <a href={firm.phoneHref} className="transition-colors hover:text-gold-soft">
              {firm.phone}
            </a>
            <br />
            <a href={`mailto:${firm.email}`} className="transition-colors hover:text-gold-soft">
              {firm.email}
            </a>
            <br />
            {firm.hours}
          </p>
        </div>
        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-gold-soft">Explore</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors duration-300 hover:text-gold-soft"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-gold-soft">
            Legal services
          </h3>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.title}
                href={`/services/${slugify(service.title)}`}
                className="transition-colors duration-300 hover:text-gold-soft"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-gold-soft">Offices</h3>
          <div className="mt-4 space-y-4 text-sm leading-6 text-[#cfe4db]">
            {offices.map((office) => (
              <p key={office.city}>
                <strong className="text-white">{office.city}</strong>
                <br />
                {office.address}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-sm text-[#cfe4db] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>© 2026 Asma Law Associates. All rights reserved.</p>
            <p className="mt-1 text-[#e5c284]">Made by FutureSort Technologies</p>
          </div>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold-soft">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-soft">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={firm.phoneHref}
        aria-label={`Call ${firm.phone}`}
        className="float-call inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white shadow-[0_12px_30px_rgba(0,52,38,0.28)] transition-transform duration-500 hover:-translate-y-1"
      >
        <Phone size={20} />
      </a>
      <a
        href={firm.whatsapp}
        className="float-whatsapp rounded-full bg-[#1f8f4e] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,52,38,0.28)] transition-transform duration-500 hover:-translate-y-1"
      >
        WhatsApp
      </a>
    </div>
  );
}
