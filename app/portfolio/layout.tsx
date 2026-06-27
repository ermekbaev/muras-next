import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Портфолио: реализованные проекты",
  description:
    "Выборка из 240+ реализованных проектов MURAS BRAND STUDIO: брендинг, текстиль, сувениры и промышленная маркировка. Фильтр по направлениям.",
  path: "/portfolio",
});

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
