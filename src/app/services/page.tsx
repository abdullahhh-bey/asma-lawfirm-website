import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Legal Services",
  description:
    "Explore 14 practice areas, from family and property law to banking, cyber crime and immigration.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="We Offer a Broad Range"
        title="All 14 Practice Areas"
        description="Comprehensive litigation, documentation, and advisory services before Civil, Family, Banking, FIA, and High Courts."
      />
      <section className="section">
        <div className="container-site grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <FadeContent key={service.title} delay={index * 0.03}>
              <SpotlightCard className="h-full">
                <Link
                  href={`/services/${slugify(service.title)}`}
                  className="flex h-full flex-col p-7"
                >
                  <h2 className="display text-[1.8rem]">{service.title}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-muted">
                    {service.detail}
                  </p>
                  <span className="mt-6 text-sm font-semibold text-sage">
                    View this practice area →
                  </span>
                </Link>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </section>
    </>
  );
}
