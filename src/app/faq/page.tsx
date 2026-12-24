import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { faqs, firm } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Legal FAQs Pakistan | Court Marriage, Khula, Property & NADRA",
  description:
    "Answers on court marriage, khula, custody, succession certificate, NADRA, bail, cyber crime, banking suits, and overseas Pakistani documents.",
  path: "/faq",
  keywords: ["legal FAQ Pakistan", "court marriage questions", "succession certificate FAQ"],
});

export default function FaqPage() {
  const categories = [...new Set(faqs.map((item) => item.category))];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <PageHero
        eyebrow="Client Guidance"
        title="Frequently Asked Questions"
        description="Clear answers on consultations, court marriage, khula, custody, property, NADRA, bail, cyber crime, banking, and overseas Pakistani documents."
      />
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-8">
            {categories.map((category) => (
              <FadeContent key={category}>
                <h2 className="display text-3xl">{category}</h2>
                <div className="mt-4 space-y-3">
                  {faqs
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <SpotlightCard key={item.q} className="p-5">
                        <details>
                          <summary className="cursor-pointer list-none font-semibold text-forest">
                            {item.q}
                          </summary>
                          <p className="mt-3 text-[15px] leading-7 text-muted">{item.a}</p>
                        </details>
                      </SpotlightCard>
                    ))}
                </div>
              </FadeContent>
            ))}
          </div>
          <FadeContent delay={0.08}>
            <aside className="rounded-[24px] bg-forest p-8 text-white">
              <h3 className="display display-light text-3xl">Direct Legal Help</h3>
              <p className="mt-4 text-[#d7ebe3]">
                Speak directly with our legal team 24/7 or send your case details
                for a confidential review.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="light">
                  <a href={firm.phoneHref}>{firm.phone}</a>
                </Button>
                <Button asChild variant="ghostLight">
                  <a href={firm.whatsapp}>WhatsApp Us</a>
                </Button>
                <Button asChild variant="ghostLight">
                  <Link href="/contact#contact-form">Open Consultation Form</Link>
                </Button>
              </div>
            </aside>
          </FadeContent>
        </div>
      </section>
    </>
  );
}
