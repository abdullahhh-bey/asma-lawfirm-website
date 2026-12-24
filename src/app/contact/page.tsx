import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { firm, offices } from "@/lib/site";
import { MapPin } from "lucide-react";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Contact a Lawyer in Pakistan",
  description:
    "Call, WhatsApp, or send a consultation request to Asma Law Associates in Faisalabad, Lahore, Karachi, and Islamabad.",
  path: "/contact",
  keywords: ["contact lawyer Pakistan", "lawyer consultation Faisalabad"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Asma Law Associates"
        description="Send a consultation request by form, then continue on WhatsApp or call. Our advocates are available 24/7, including for overseas Pakistani documentation."
      />
      <section className="section">
        <div className="container-site">
          <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[var(--shadow)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-forest p-8 text-white lg:p-10">
              <h2 className="display display-md display-light">Contact Us Now</h2>
              <p className="mt-4 text-[#d7ebe3]">
                Available 7 days a week, 24 hours for urgent legal matters,
                online appointments, and overseas Pakistani documentation.
              </p>
              <div className="mt-8 space-y-3 text-sm">
                <p>{firm.phone}</p>
                <p>{firm.email}</p>
                <p>{firm.hours}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="light">
                  <a href={firm.phoneHref}>Call Now</a>
                </Button>
                <Button asChild variant="ghostLight">
                  <a href={firm.whatsapp}>WhatsApp Us</a>
                </Button>
              </div>
            </div>
            <div className="p-8 lg:p-10">
              <Suspense fallback={<p>Loading form…</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>

          <div className="mt-16">
            <FadeContent>
              <p className="eyebrow">Regional Chambers</p>
              <h2 className="display display-lg mt-4">Our Offices Across Pakistan</h2>
            </FadeContent>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {offices.map((office, index) => (
                <FadeContent key={office.city} delay={index * 0.05}>
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="display text-2xl">{office.city}</h3>
                      <MapPin className="text-sage" size={18} />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted">{office.address}</p>
                    <a href={firm.phoneHref} className="mt-5 inline-block text-sm font-semibold text-sage">
                      {firm.phone}
                    </a>
                  </SpotlightCard>
                </FadeContent>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
