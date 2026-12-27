import { FittedImage } from "@/components/fitted-image";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { aboutAreas, firm } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "About Asma Law Associates | Law Firm in Faisalabad",
  description:
    "About Asma Law Associates and Advocate Asma Tanveer Randhawa, first Legal Advisor of Pakistan Railways, serving Pakistan and overseas clients.",
  path: "/about",
  keywords: ["Asma Tanveer Randhawa", "law firm Faisalabad", "Pakistan Railways legal advisor"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Asma Law Associates"
        description="A Pakistani law firm committed to expert legal solutions with integrity, professionalism, and dedication."
      />
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <FadeContent>
              <div className="mb-8 overflow-hidden rounded-[22px] border border-line bg-white">
                <FittedImage
                  src="/images/gavel-book.jpeg"
                  alt="Asma Law Associates courtroom advocacy"
                  width={1042}
                  height={695}
                  sizes="(max-width: 1024px) 100vw, 720px"
                />
              </div>
              <p className="lead text-ink">
                Our team combines deep legal knowledge with practical courtroom
                experience to deliver results that matter, whether you need
                discreet advisory counsel, active litigation representation, or
                international legal documentation.
              </p>
              <p className="lead mt-5">
                The practice grew from courtroom work in Faisalabad into a firm
                serving clients across Pakistan and overseas. Advocate Asma
                Tanveer Randhawa is widely recognised as the first Legal Advisor
                of Pakistan Railways and a panel lawyer associated with railway
                and public-sector matters, alongside a broad private practice in
                family, property, banking, cyber, and civil work.
              </p>
              <p className="lead mt-5">
                She became an advocate of the High Court in 2002 after completing
                her LL.B. with distinction and a gold medal from an institution
                affiliated with the University of the Punjab. The firm also
                handles High Court writs, appeals, and revisions, apostille and
                attestation for overseas clients, and service of court documents
                in Pakistan for cases pending abroad.
              </p>
            </FadeContent>
            <FadeContent delay={0.08} className="mt-10">
              <h2 className="display display-md">Core Areas of Representation</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {aboutAreas.map((item) => (
                  <li key={item}>
                    <SpotlightCard className="flex h-full gap-3 p-5 text-[15px] leading-7">
                      <CheckCircle2 className="mt-1 shrink-0 text-sage" size={18} />
                      {item}
                    </SpotlightCard>
                  </li>
                ))}
              </ul>
            </FadeContent>
          </div>
          <FadeContent delay={0.1}>
            <aside className="rounded-[24px] bg-forest p-8 text-white">
              <h3 className="display display-light text-3xl">Our Offices</h3>
              <p className="mt-4 text-[#d7ebe3]">
                Serving clients across Faisalabad, Karachi, Lahore, and
                Islamabad, as well as overseas Pakistanis worldwide.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="light">
                  <a href={firm.phoneHref}>{firm.phone}</a>
                </Button>
                <Button asChild variant="ghostLight">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </aside>
          </FadeContent>
        </div>
      </section>
    </>
  );
}
