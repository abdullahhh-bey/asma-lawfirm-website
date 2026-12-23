import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { faqs, firm } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on consultations, court coverage, overseas documentation and confidentiality.",
};

export default function FaqPage() {
  const categories = [...new Set(faqs.map((item) => item.category))];

  return (
    <>
      <PageHero
        eyebrow="Client Guidance"
        title="Frequently Asked Questions"
        description="Clear answers on consultations, regional court coverage, overseas Pakistani documentation, and client confidentiality."
      />
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="display text-3xl">{category}</h2>
                <div className="mt-4 space-y-3">
                  {faqs
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <details key={item.q} className="card p-5">
                        <summary className="cursor-pointer list-none font-semibold text-forest">
                          {item.q}
                        </summary>
                        <p className="mt-3 text-[15px] leading-7 text-muted">{item.a}</p>
                      </details>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <Reveal>
            <aside className="rounded-[24px] bg-forest p-8 text-white">
              <p className="eyebrow text-gold-soft before:bg-gold">Still Have Questions?</p>
              <h3 className="display mt-4 text-3xl text-white">Direct Legal Help</h3>
              <p className="mt-4 text-[#d7ebe3]">
                Speak directly with our legal team 24/7 or send your case details
                for a confidential review.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="light">
                  <a href={firm.phoneHref}>{firm.phone}</a>
                </Button>
                <Button asChild variant="ghost" className="border-gold text-white hover:bg-white/10">
                  <a href={firm.whatsapp}>WhatsApp Us</a>
                </Button>
                <Button asChild variant="ghost" className="border-white/20 text-white hover:bg-white/10">
                  <Link href="/contact#contact-form">Open Consultation Form</Link>
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
