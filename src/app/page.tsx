import { HomePage } from "@/components/home-page";
import { JsonLd } from "@/components/json-ld";
import { firm, homeFaqs, offices } from "@/lib/site";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Law Firm in Pakistan | Family, Property & Court Lawyers",
  description:
    "Asma Law Associates is a law firm in Pakistan for family law, court marriage, khula, property, banking, cyber crime, NADRA, and overseas Pakistani cases.",
  path: "/",
  keywords: [
    "best lawyer in Faisalabad",
    "law firm Faisalabad",
    "overseas Pakistani lawyer",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LegalService",
            name: firm.name,
            url: siteUrl,
            telephone: firm.phone,
            email: firm.email,
            areaServed: "Pakistan",
            address: offices.map((office) => ({
              "@type": "PostalAddress",
              addressLocality: office.city,
              streetAddress: office.address,
              addressCountry: "PK",
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        ]}
      />
      <HomePage />
    </>
  );
}
