import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Контакты и заявка",
  description:
    "Свяжитесь с MURAS BRAND STUDIO: г. Бишкек, М. Фрунзе 147. Телефон +996 (556) 30-15-15, muras.brand@gmail.com. Расчёт бесплатный, отвечаем в течение 30 минут.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
