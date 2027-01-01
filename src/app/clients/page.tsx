import { CommitmentSection } from "@/components/commitment-section";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { firm } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Clients",
  description:
    "Why clients choose Asma Law Associates for family, property, banking, cyber crime, NADRA, custody, and bail matters in Pakistan.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Trust"
        title="Why Clients Choose Us"
        description="Trusted by individuals, families, businesses, and overseas Pakistanis for dedicated representation and discreet legal counsel."
      />
      <CommitmentSection />
      <section className="section">
        <div className="container-site">
          <FadeContent className="rounded-[28px] bg-forest p-8 text-white md:flex md:items-center md:justify-between">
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
