import { FaintBackdrop } from "@/components/faint-backdrop";
import FadeContent from "@/components/react-bits/FadeContent";

export function PageHero({
  eyebrow,
  title,
  description,
  faintImage = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  faintImage?: boolean;
}) {
  return (
    <section className="page-hero-blend grain relative overflow-hidden border-b border-line">
      {faintImage ? <FaintBackdrop /> : null}
      <div className="container-site relative z-10 py-20">
        <FadeContent>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display display-lg mt-5 max-w-4xl">{title}</h1>
          <div className="mt-6 h-px w-28 bg-gold" />
          <p className="lead mt-6 max-w-2xl">{description}</p>
        </FadeContent>
      </div>
      <div className="page-hero-rule" />
    </section>
  );
}
