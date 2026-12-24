import Image from "next/image";

type FittedImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  maxHeight?: number;
  fillBox?: boolean;
  fit?: "contain" | "cover";
};

export function FittedImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px",
  maxHeight,
  fillBox = false,
  fit = "contain",
}: FittedImageProps) {
  if (fillBox) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
        style={{ objectFit: fit }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={`mx-auto object-contain ${className}`}
      style={{
        width: maxHeight ? "auto" : "100%",
        maxWidth: "100%",
        height: "auto",
        maxHeight: maxHeight ? `${maxHeight}px` : undefined,
        objectFit: "contain",
      }}
    />
  );
}
