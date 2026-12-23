import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using this website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Please read these terms before using the website."
      />
      <FadeContent>
        <article className="container-site max-w-3xl py-16 text-[16px] leading-8 text-muted">
          <p className="font-semibold text-forest">
            Draft. Have the firm review this before publishing.
          </p>
          <p className="mt-5">
            Content on this website is general information and is not legal advice.
            Sending an enquiry does not create an advocate and client relationship.
            That begins only once the firm agrees to act for you.
          </p>
        </article>
      </FadeContent>
    </>
  );
}
