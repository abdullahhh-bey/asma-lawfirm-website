import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { firm } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Advocate Asma Tanveer Randhawa | High Court Lawyer",
  description:
    "Meet Advocate Asma Tanveer Randhawa, founder of Asma Law Associates and first Legal Advisor of Pakistan Railways.",
  path: "/team",
  keywords: ["Asma Tanveer Randhawa advocate", "female lawyer Faisalabad"],
});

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
                src="/images/advocate.jpg"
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
              Courts. She became a High Court advocate in 2002 after an LL.B.
              with distinction and a gold medal, and she has worked on women’s
              economic rights and the case for a High Court bench in Faisalabad.
            </p>
            <p className="lead mt-5">
              Her practice covers family law, child custody, property and
              inheritance, NADRA certificates, bail, banking, cyber crime, and
              overseas documentation. For professional credentials, court
              admissions, and specialized practice inquiries, contact the firm
              directly.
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
