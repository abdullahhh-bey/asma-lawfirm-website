import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { firm } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Advocates",
  description: "Meet Advocate Asma Tanveer Randhawa and the legal team.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The Attorneys"
        title="Our Legal Team"
        description="Dedicated advocates representing clients across District, Session, Banking, FIA, and High Courts."
      />
      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeContent>
            <SpotlightCard className="overflow-hidden p-3">
              <Image
                src="/advocate.jpg"
                alt="Advocate Asma Tanveer Randhawa"
                width={878}
                height={1024}
                className="h-auto w-full rounded-[18px] object-contain"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
            </SpotlightCard>
          </FadeContent>
          <FadeContent delay={0.1}>
            <p className="eyebrow">Principal Advocate</p>
            <h2 className="display display-lg mt-4">
              Advocate Asma Tanveer Randhawa
            </h2>
            <p className="lead mt-5">
              Leading a practice with offices in Faisalabad, Lahore, Karachi,
              and Islamabad. She is known as the first Legal Advisor of Pakistan
              Railways and appears before Civil, Family, Banking, FIA, and High
              Courts. For professional credentials, court admissions, and
              specialized practice inquiries, contact the firm directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href={firm.phoneHref}>Call {firm.phone}</a>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/contact#contact-form">Book Consultation</Link>
              </Button>
            </div>
          </FadeContent>
        </div>
      </section>
    </>
  );
}
