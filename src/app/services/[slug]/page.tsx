import { FittedImage } from "@/components/fitted-image";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { firm, services } from "@/lib/site";
import { slugify } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: slugify(service.title) }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => slugify(item.title) === slug);
  if (!service) return { title: "Legal Service" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => slugify(item.title) === slug);
  if (!service) notFound();

  const related = services
    .filter((item) => item.title !== service.title)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Practice Area"
        title={service.title}
        description={service.summary}
      />
      <section className="section">
        <div className="container-site grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeContent>
            <SpotlightCard className="overflow-hidden p-5 sm:p-8">
              <div className="mb-6 overflow-hidden rounded-[18px] bg-ivory">
                <FittedImage
                  src={service.image}
                  alt={service.imageAlt}
                  width={service.imageWidth}
                  height={service.imageHeight}
                  sizes="(max-width: 768px) 100vw, 640px"
                />
              </div>
              <h2 className="display display-md">How we can help</h2>
              <p className="lead mt-4">{service.detail}</p>
              <ul className="mt-8 grid gap-4">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-7">
                    <CheckCircle2 className="mt-1 shrink-0 text-sage" size={18} />
                    {point}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </FadeContent>
          <FadeContent delay={0.08}>
            <aside className="rounded-[24px] bg-forest p-8 text-white">
              <h2 className="display display-light text-3xl">Discuss this matter</h2>
              <p className="mt-4 text-[#d7ebe3]">
                Speak with our advocates about {service.title.toLowerCase()} and
                the next practical step for your case.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="light">
                  <Link href={`/contact?service=${slug}#contact-form`}>
                    Book Consultation
                  </Link>
                </Button>
                <Button asChild variant="ghostLight">
                  <a href={firm.phoneHref}>{firm.phone}</a>
                </Button>
              </div>
            </aside>
          </FadeContent>
        </div>
        <div className="container-site mt-14">
          <h2 className="display display-md">Related practice areas</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item, index) => (
              <FadeContent key={item.title} delay={index * 0.05}>
                <SpotlightCard className="h-full">
                  <Link
                    href={`/services/${slugify(item.title)}`}
                    className="flex h-full flex-col p-6"
                  >
                    <h3 className="display text-[1.5rem]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.summary}</p>
                  </Link>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
