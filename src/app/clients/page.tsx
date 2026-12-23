import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { firm, testimonials } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clients & Reviews",
  description: "Why clients choose Asma Law Associates, and what they say.",
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Trust"
        title="Clients & Reviews"
        description="Trusted by individuals, families, businesses, and overseas Pakistanis for dedicated representation and discreet legal counsel."
      />
      <section className="section">
        <div className="container-site">
          <Reveal className="card grid gap-8 p-8 lg:grid-cols-[0.9fr_1.1fr]">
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
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="card p-7"
                  dir={item.urdu ? "rtl" : "ltr"}
                  lang={item.urdu ? "ur" : "en"}
                >
                  <p className="leading-8">“{item.quote}”</p>
                  <div className="mt-6 border-t border-line pt-4">
                    <h3 className="font-semibold text-forest">{item.name}</h3>
                    <p className="text-sm text-sage">{item.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <Reveal className="mt-16 rounded-[28px] bg-forest p-8 text-white md:flex md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-gold-soft before:bg-gold">
                Ready to Discuss Your Case?
              </p>
              <h2 className="display mt-4 text-4xl text-white">
                Speak With Our Legal Team Today
              </h2>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
              <Button asChild variant="light">
                <Link href="/contact#contact-form">Book Consultation</Link>
              </Button>
              <Button asChild variant="ghost" className="border-gold text-white hover:bg-white/10">
                <a href={firm.phoneHref}>{firm.phone}</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
