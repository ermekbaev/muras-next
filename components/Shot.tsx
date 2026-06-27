import Image from "next/image";

// Fills its (positioned) parent with a real photo, cropping to cover.
// Drop-in replacement for the SVG <ProductShot> placeholder.
export default function Shot({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 900px) 100vw, 50vw"
      style={{ objectFit: "cover" }}
      priority={priority}
    />
  );
}
