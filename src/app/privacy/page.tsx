import { PageHero } from "@/components/page-hero";
import FadeContent from "@/components/react-bits/FadeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How enquiry details are handled.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How consultation details are received and used."
      />
      <FadeContent>
        <article className="container-site max-w-3xl py-16 text-[16px] leading-8 text-muted">
          <p className="font-semibold text-forest">
            Draft. Have the firm review this before publishing.
          </p>
          <p className="mt-5">
            When you contact us we receive the details you choose to send: name,
            email, phone, country, subject and message. We use them to respond to
            your enquiry. The form opens your email app, whose own privacy terms
            apply. This site also loads fonts from Google Fonts.
          </p>
          <p className="mt-5">
            To ask about or delete your information, email
            asma@asmalawyersinpakistan.com.
          </p>
        </article>
      </FadeContent>
    </>
  );
}
