import { FaintBackdrop } from "@/components/faint-backdrop";
import { FittedImage } from "@/components/fitted-image";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Legal Services in Pakistan | Family, Property, Banking & Cyber",
  description:
    "Legal services in Pakistan across 14 practice areas, including family law, property, banking, cyber crime, NADRA, custody, bail, and immigration.",
  path: "/services",
  keywords: ["legal services Pakistan", "lawyer services Faisalabad"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="We Offer a Broad Range"
        title="All 14 Practice Areas"
        description="Comprehensive litigation, documentation, and advisory services before Civil, Family, Banking, FIA, and High Courts."
        faintImage
      />
      <section className="section relative overflow-hidden">
        <FaintBackdrop />
        <div className="container-site relative z-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <FadeContent key={service.title} delay={index * 0.03}>
              <SpotlightCard className="h-full">
                <Link
                  href={`/services/${slugify(service.title)}`}
                  className="flex h-full flex-col p-5 sm:p-7"
                >
                  <div className="relative mb-5 h-[220px] w-full overflow-hidden rounded-[16px] bg-ivory sm:h-[240px]">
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
