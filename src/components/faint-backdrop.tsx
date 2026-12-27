import Image from "next/image";

export function FaintBackdrop({
  src = "/images/scales-gavel.jpeg",
}: {
  src?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="faint-backdrop-image object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,243,236,0.86),rgba(246,243,236,0.78))]" />
    </div>
  );
}
