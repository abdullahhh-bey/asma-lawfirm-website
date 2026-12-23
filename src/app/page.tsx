"use client";

import { ContactForm } from "@/components/contact-form";
import { Reveal, SplitHeading } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { faqs, firm, services, testimonials } from "@/lib/site";
import { slugify } from "@/lib/utils";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  Scale,
  ShieldCheck,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { useLanguage } from "@/components/providers";

const HeroEmblem = dynamic(
  () => import("@/components/three/logo-scene").then((mod) => mod.HeroEmblem),
  { ssr: false },
);

export default function HomePage() {
  const { lang } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-white">
        <div className="absolute inset-0">
          <Image
            src="/chambers.webp"
            alt="Asma Law Associates chambers"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,25,16,0.94),rgba(2,25,16,0.72),rgba(2,25,16,0.45))]" />
        </div>
        <div className="container-site relative grid items-center gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <Reveal>
              <p className="eyebrow text-gold-soft before:bg-gold">
                Working With Excellent Attorneys
              </p>
            </Reveal>
            <h1 className="display display-xl mt-6 text-white">
              <SplitHeading
                text={
                  lang === "ur"
                    ? "آپ کے قانونی حقوق۔ ہمارا عزم۔"
                    : "Your Legal Rights. Our Commitment."
                }
              />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#d7ebe3]">
                Asma Law Associates is a multidisciplinary law firm committed to
                expert legal solutions with integrity, professionalism, and
                dedication across family, property, banking, civil, criminal,
                cyber, and immigration law.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="gold">
                  <Link href="/contact#contact-form">Book a Consultation</Link>
                </Button>
                <Button asChild variant="ghost" className="border-white/20 text-white hover:bg-white/10">
                  <Link href="/services">Explore Our Services</Link>
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#d7ebe3]">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-gold" />
                  Faisalabad • Lahore • Karachi • Islamabad
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-gold" />
                  Discreet & Confidential
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="relative mx-auto h-[340px] w-full max-w-[420px]">
            <div className="absolute inset-6 rounded-full bg-gold/10 blur-3xl" />
            <HeroEmblem />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="eyebrow">Trusted Legal Counsel</p>
            <h2 className="display display-lg mt-4">Welcome to Asma Law Associates</h2>
            <p className="lead mt-5">
              Our experienced legal team combines deep statutory knowledge with
              practical courtroom advocacy to deliver decisive representation,
              documentation, and advisory support for clients across Pakistan and
              abroad.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Family law, khula, child custody, guardianship, and probate",
                "NADRA civil records & overseas powers of attorney",
                "Property disputes, banking recovery stays & mortgages",
                "Civil, criminal, FIA cyber crime, and immigration matters",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-7">
                  <CheckCircle2 className="mt-1 shrink-0 text-sage" size={18} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {[
                [Clock3, "On Time at Services"],
                [MapPin, "Available at Your Location"],
                [Scale, "Online Appointment"],
              ].map(([Icon, label]) => (
                <div key={String(label)} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-forest">
                    <Icon size={18} />
                  </span>
                  {label as string}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="card overflow-hidden">
              <Image
                src="/advocate.webp"
                alt="Advocate Asma Tanveer Randhawa"
                width={896}
                height={1200}
                className="aspect-[4/4.4] w-full object-cover object-top"
              />
              <div className="p-7">
                <p className="eyebrow">Principal Advocate</p>
                <h3 className="display display-md mt-3">
                  Advocate Asma Tanveer Randhawa
                </h3>
                <p className="mt-3 text-muted">
                  Direct representation before Civil, Family, Banking, FIA, and
                  High Courts across Pakistan.
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span>{firm.phone}</span>
                  <Link href="/contact#contact-form" className="font-semibold text-sage">
                    Request Counsel →
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow">We Offer a Broad Range</p>
              <h2 className="display display-lg mt-4">Our Practice Areas</h2>
            </Reveal>
            <p className="lead max-w-md">
              Specialized legal representation across 14 core practice areas for
              individuals, families, and enterprises.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <Reveal key={service.title} delay={index * 0.05}>
                <Link
                  href={`/services#${slugify(service.title)}`}
                  className="card flex h-full flex-col p-7"
                >
                  <h3 className="display text-[1.7rem]">{service.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-muted">
                    {service.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage">
                    Learn more <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="ghost">
              <Link href="/services">View All 14 Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <Reveal className="card grid gap-8 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div>
              <p className="eyebrow">Our Commitment</p>
              <h2 className="display display-md mt-4">Why Clients Choose Us</h2>
              <p className="lead mt-4">
                One of the distinctive multidisciplinary law firms providing
                superior legal counsel across Pakistan and for overseas clients.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Personalized Care", "Tailored case strategy for every client."],
                ["Skilled Litigators", "Experienced across Civil & High Courts."],
                ["Discreet Advice", "Strict privacy for sensitive matters."],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-2xl bg-ivory p-5">
                  <h3 className="font-semibold text-forest">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal>
              <p className="eyebrow">Client Testimonials</p>
              <h2 className="display display-lg mt-4">Reviews From Our Clients</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {testimonials.map((item, index) => (
                <Reveal key={item.name} delay={index * 0.05}>
                  <article
                    className="card h-full p-7"
                    dir={item.urdu ? "rtl" : "ltr"}
                    lang={item.urdu ? "ur" : "en"}
                  >
                    <p className="text-[15px] leading-8">“{item.quote}”</p>
                    <div className="mt-6 border-t border-line pt-4">
                      <h3 className="font-semibold text-forest">{item.name}</h3>
                      <p className="text-sm text-sage">{item.meta}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site max-w-3xl">
          <Reveal>
            <h2 className="display display-md">Common questions</h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.slice(0, 3).map((item) => (
              <details key={item.q} className="card p-5">
                <summary className="cursor-pointer list-none font-semibold text-forest">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-6">
            <Button asChild variant="ghost">
              <Link href="/faq">See all questions</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site overflow-hidden rounded-[28px] border border-line bg-white shadow-[var(--shadow)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-forest p-8 text-white lg:p-10">
            <p className="eyebrow text-gold-soft before:bg-gold">Looking For Help?</p>
            <h2 className="display display-md mt-4 text-white">Contact Us Now</h2>
            <p className="mt-4 text-[#d7ebe3]">
              Available 7 days a week, 24 hours for urgent legal matters, online
              appointments, and overseas Pakistani documentation.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <p>{firm.phone}</p>
              <p>{firm.email}</p>
              <p>{firm.hours}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="light">
                <a href={firm.phoneHref}>Call Now</a>
              </Button>
              <Button asChild variant="ghost" className="border-gold text-white hover:bg-white/10">
                <a href={firm.whatsapp}>WhatsApp Us</a>
              </Button>
            </div>
          </div>
          <div className="p-8 lg:p-10">
            <Suspense fallback={<p>Loading form…</p>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
