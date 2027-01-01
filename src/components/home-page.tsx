"use client";

import { CommitmentSection } from "@/components/commitment-section";
import { CommonQuestions } from "@/components/common-questions";
import { ContactForm } from "@/components/contact-form";
import { FittedImage } from "@/components/fitted-image";
import { Reveal } from "@/components/motion/reveal";
import BlurText from "@/components/react-bits/BlurText";
import FadeContent from "@/components/react-bits/FadeContent";
import Magnet from "@/components/react-bits/Magnet";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { firm, services } from "@/lib/site";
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
import { Suspense, useState } from "react";
import { useLanguage } from "@/components/providers";

const HeroEmblem = dynamic(
  () => import("@/components/three/logo-scene").then((mod) => mod.HeroEmblem),
  { ssr: false },
);

export function HomePage() {
  const { lang } = useLanguage();
  const [emblemReady, setEmblemReady] = useState(false);

  return (
    <>
      <section className="relative overflow-x-visible overflow-y-hidden bg-forest-deep text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/chambers.webp"
            alt="Asma Law Associates chambers"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,25,16,0.94),rgba(2,25,16,0.72),rgba(2,25,16,0.45))]" />
        </div>
        <div className="container-site relative grid items-center gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <h1 className="display display-xl display-light hero-title">
              <BlurText
                text={
                  lang === "ur"
                    ? "آپ کے قانونی حقوق۔ ہمارا عزم۔"
                    : "Your Legal Rights. Our Commitment."
                }
                trigger="load"
                delay={70}
                color="#f7f4ee"
                className="display display-xl display-light hero-title"
              />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#d7ebe3]">
                Asma Law Associates is a law firm in Pakistan, based in
                Faisalabad, with chambers in Lahore, Karachi, and Islamabad.
                We represent clients in family law, court marriage, khula,
                property and inheritance, banking, cyber crime, NADRA records,
                and overseas Pakistani matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnet axis="x">
                  <Button asChild variant="gold">
                    <Link href="/contact#contact-form">Book a Consultation</Link>
                  </Button>
                </Magnet>
                <Magnet axis="x">
                  <Button asChild variant="ghostLight">
                    <Link href="/services">Explore Our Services</Link>
                  </Button>
                </Magnet>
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
          <Reveal delay={0.2} className="hero-emblem">
            <div className="hero-emblem-glow" />
            {emblemReady ? null : (
              <Image
                src="/images/logo-emblem.png"
                alt="Asma Law Associates emblem"
                width={1096}
                height={646}
                className="hero-emblem-fallback"
                priority
              />
            )}
            <div
              className={`hero-emblem-canvas${emblemReady ? " is-ready" : ""}`}
            >
              <HeroEmblem onReady={() => setEmblemReady(true)} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <FadeContent>
            <p className="eyebrow">Trusted Legal Counsel</p>
            <h2 className="display display-lg mt-4">
              <BlurText text="Welcome to Asma Law Associates" className="display display-lg" />
            </h2>
            <p className="lead mt-5">
              Advocate Asma Tanveer Randhawa leads a practice known for family,
              custody, property, NADRA, bail, banking, and FIA cyber crime work.
              We also assist overseas Pakistanis with power of attorney,
              apostille, and court documents without unnecessary travel.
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
          </FadeContent>
          <Reveal delay={0.1}>
            <SpotlightCard className="overflow-hidden">
              <Image
                src="/images/advocate.jpg"
                alt="Advocate Asma Tanveer Randhawa"
                width={878}
                height={1024}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1024px) 100vw, 420px"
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
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <FadeContent>
              <p className="eyebrow">We Offer a Broad Range</p>
              <h2 className="display display-lg mt-4">
                <BlurText text="Our Practice Areas" className="display display-lg" />
              </h2>
            </FadeContent>
            <p className="lead max-w-md">
              Specialized legal representation across 14 core practice areas for
              individuals, families, and enterprises.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <FadeContent key={service.title} delay={index * 0.06}>
                <SpotlightCard className="practice-card h-full">
                  <Link
                    href={`/services/${slugify(service.title)}`}
                    className="flex h-full flex-col"
                  >
                    <div className="practice-card-media">
                      <FittedImage
                        src={service.image}
                        alt={service.imageAlt}
                        width={service.imageWidth}
                        height={service.imageHeight}
                        fillBox
                        fit="cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 360px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                      <h3 className="display text-[1.65rem]">{service.title}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-7 text-muted">
                        {service.summary}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage">
                        Learn more <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="ghost">
              <Link href="/services">View All 14 Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <CommitmentSection />

      <CommonQuestions />

      <section className="section">
        <div className="container-site overflow-hidden rounded-[28px] border border-line bg-white shadow-[var(--shadow)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-forest p-8 text-white lg:p-10">
            <h2 className="display display-md display-light">Contact Us Now</h2>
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
              <Button asChild variant="ghostLight">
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
