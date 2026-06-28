import type { Metadata } from "next";

// Central site config — single source of truth for SEO metadata, JSON-LD and contacts.
// Override the production origin via NEXT_PUBLIC_SITE_URL at build/deploy time.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://muras-brand.kg"
).replace(/\/$/, "");

export const SITE = {
  name: "MURAS BRAND STUDIO",
  shortName: "MURAS BRAND",
  url: SITE_URL,
  locale: "ru_RU",
  description:
    "Студия брендирования полного цикла в Бишкеке: вышивка, DTF и UV-печать, лазерная и плоттерная резка, объёмные буквы и монтаж автовышкой. Проектируем, производим, устанавливаем.",
  keywords: [
    "брендирование Бишкек",
    "печать Бишкек",
    "UV DTF печать",
    "DTF печать",
    "наружная реклама Бишкек",
    "объёмные буквы",
    "вышивка логотипа",
    "лазерная резка",
    "корпоративный мерч",
  ],
  // Contacts (источник правды — старый лендинг muras-brand.kg)
  phone: "+996 (556) 30-15-15",
  phoneRaw: "+996556301515",
  email: "muras.brand@gmail.com",
  whatsapp: "https://wa.me/996556301515",
  instagram: "https://www.instagram.com/murasbrand.kg",
  address: {
    street: "ул. Шоокум, 2",
    locality: "Бишкек",
    country: "KG",
  },
  openingHours: "Mo-Sa 10:00-20:00",
  geo: { lat: 42.8746, lng: 74.6042 },
} as const;

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: SITE.name,
};

// Build per-page metadata so every route gets a unique title/description,
// a canonical URL and the shared OG/Twitter image (file-convention OG images
// are not inherited by nested segments, so we set them explicitly).
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = opts.path || "/";
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      images: [OG_IMAGE],
    },
    twitter: {
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE.url],
    },
  };
}
