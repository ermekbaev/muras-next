import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Услуги: печать, вышивка, наружная реклама",
  description:
    "Полный цикл брендирования в Бишкеке: UV DTF и DTF печать, вышивка логотипов, лазерная и плоттерная резка, объёмные буквы и вывески, корпоративный мерч.",
  path: "/services",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
