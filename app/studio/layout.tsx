import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Студия и оборудование",
  description:
    "Производство полного цикла в Бишкеке: 8 производственных линий и собственная автовышка 12 м. UV DTF, DTF, лазер, вышивка, эко-сольвент, плоттер.",
  path: "/studio",
});

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
