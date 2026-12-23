import { Reveal } from "@/components/motion/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="grain border-b border-line bg-[linear-gradient(180deg,#eef7f2, #f6f3ec)]">
      <div className="container-site py-20">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display display-lg mt-5 max-w-4xl">{title}</h1>
          <p className="lead mt-5 max-w-2xl">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
