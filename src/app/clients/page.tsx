import { CommitmentSection } from "@/components/commitment-section";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { firm, testimonials } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Client Reviews",
  description:
    "Client reviews for Asma Law Associates on family, property, banking, cyber crime, NADRA, custody, and bail matters in Pakistan.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Trust"
        title="Clients & Reviews"
        description="Trusted by individuals, families, businesses, and overseas Pakistanis for dedicated representation and discreet legal counsel."
      />
      <CommitmentSection />
      <section className="section pt-0">
        <div className="container-site">
          <FadeContent>
            <p className="eyebrow">Client Testimonials</p>
            <h2 className="display display-lg mt-4">Reviews From Our Clients</h2>
          </FadeContent>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map((item, index) => (
              <FadeContent key={item.name} delay={index * 0.05}>
                <SpotlightCard className="h-full p-7">
                  <article
                    dir={item.urdu ? "rtl" : "ltr"}
                    lang={item.urdu ? "ur" : "en"}
                  >
                    <p className="leading-8">“{item.quote}”</p>
                    <div className="mt-6 border-t border-line pt-4">
                      <h3 className="font-semibold text-forest">{item.name}</h3>
                      <p className="text-sm text-sage">{item.meta}</p>
                    </div>
                  </article>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>

          <FadeContent className="mt-16 rounded-[28px] bg-forest p-8 text-white md:flex md:items-center md:justify-between">
            <div>
              <h2 className="display display-light text-4xl">
                Speak With Our Legal Team Today
              </h2>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
              <Button asChild variant="light">
                <Link href="/contact#contact-form">Book Consultation</Link>
              </Button>
              <Button asChild variant="ghostLight">
                <a href={firm.phoneHref}>{firm.phone}</a>
              </Button>
            </div>
          </FadeContent>
        </div>
      </section>
    </>
  );
}
