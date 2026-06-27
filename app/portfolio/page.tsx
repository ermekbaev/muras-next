"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BlobBG } from "@/components/graphics";
import Shot from "@/components/Shot";
import { useReveal } from "@/components/useReveal";

type Work = {
  id: number;
  cat: string; // filter key
  catLabel: string;
  title: string;
  sub: string;
  img: string;
};

// Размер плитки НЕ хранится у фото — он назначается автоматически по позиции
// в выводимом списке. Узор подобран так, что один цикл (14 плиток) ровно
// заполняет 12-колоночную сетку без дыр. Поэтому любое новое фото (из будущей
// админки) само встаёт в ту же «живую» мозаику — порядок задаёт раскладку.
const PF_SIZES = [
  "s-tall", "s-sq", "s-sq", "s-sq", "s-sq",
  "s-wide", "s-small", "s-small",
  "s-small", "s-small", "s-small", "s-small",
  "s-wide", "s-wide",
] as const;

export default function PortfolioPage() {
  useReveal();
  const router = useRouter();
  const [filter, setFilter] = useState("all");

  const works: Work[] = [
    { id: 1, cat: "branding", catLabel: "Брендинг", title: "Объёмные буквы на фасад", sub: "Композит · монтаж автовышкой", img: "/media/portfolio/letter.jpg" },
    { id: 2, cat: "textile", catLabel: "Текстиль", title: "Брендированные лежаки ROYAL", sub: "Печать на текстиле", img: "/media/portfolio/royal-lezhak.jpg" },
    { id: 3, cat: "souvenirs", catLabel: "Сувениры", title: "Термосы MBANK", sub: "UV DTF · корпоративный мерч", img: "/media/portfolio/mbank-termos.jpg" },
    { id: 4, cat: "branding", catLabel: "Брендинг", title: "Вывеска FLAGMAN", sub: "UV DTF на нержавеющей стали", img: "/media/portfolio/flagman-kaska.jpg" },
    { id: 5, cat: "industrial", catLabel: "Промышленность", title: "Промышленные каски", sub: "Маркировка UV DTF", img: "/media/portfolio/kaski.jpg" },
    { id: 6, cat: "textile", catLabel: "Текстиль", title: "Шопперы ROYAL", sub: "Печать на сумках", img: "/media/portfolio/shopper-royal.jpg" },
    { id: 7, cat: "textile", catLabel: "Текстиль", title: "Шопперы AYGEN", sub: "Брендирование текстиля", img: "/media/portfolio/shopper-aygen.jpg" },
    { id: 8, cat: "souvenirs", catLabel: "Сувениры", title: "Сувенирная продукция", sub: "UV-печать на подарках", img: "/media/portfolio/muras100.jpg" },
    { id: 9, cat: "textile", catLabel: "Текстиль", title: "Брендированная одежда", sub: "Вышивка / DTF", img: "/media/portfolio/muras04.jpg" },
    { id: 10, cat: "souvenirs", catLabel: "Сувениры", title: "Подарочный набор", sub: "Лазер · UV-печать", img: "/media/portfolio/muras07.jpg" },
    { id: 11, cat: "industrial", catLabel: "Промышленность", title: "Промышленная маркировка", sub: "UV DTF на корпусах", img: "/media/portfolio/muras103.jpg" },
    { id: 12, cat: "branding", catLabel: "Брендинг", title: "Наружная реклама", sub: "Световые объёмные буквы", img: "/media/portfolio/muras05.jpg" },
  ];

  const filters: [string, string][] = [
    ["all", "Все"],
    ["branding", "Брендинг"],
    ["textile", "Текстиль"],
    ["souvenirs", "Сувениры"],
    ["industrial", "Промышленность"],
  ];

  const filtered = filter === "all" ? works : works.filter((w) => w.cat === filter);

  return (
    <div>
      <BlobBG />

      <section className="hero wrap" style={{ paddingBottom: 40 }}>
        <div className="hero-meta">
          <div>§ ПОРТФОЛИО / 240+ ПРОЕКТОВ</div>
          <div>CASE STUDIES</div>
          <div>ARCHIVE 2018—2026</div>
        </div>
        <h1 className="hero-title reveal" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
          <span className="line">Что мы <em>уже</em></span>
          <span className="line outline">сделали</span>
          <span className="line">для других.</span>
        </h1>
        <p className="hero-sub reveal">
          Выборка из 240+ реализованных проектов. Фильтруйте по направлению.
        </p>
      </section>

      <section className="sect wrap">
        <div className="filter-bar reveal">
          {filters.map(([k, l]) => (
            <button key={k} className={`chip ${filter === k ? "on" : ""}`} onClick={() => setFilter(k)}>
              {l}{" "}
              {k !== "all" && (
                <span className="mono small" style={{ opacity: 0.6, marginLeft: 4 }}>
                  {works.filter((w) => w.cat === k).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="pf-grid reveal">
          {filtered.map((w, i) => (
            <div key={w.id} className={`pf-item ${PF_SIZES[i % PF_SIZES.length]}`} style={{ transitionDelay: `${i * 30}ms` }}>
              <Shot src={w.img} alt={w.title} />
              <div className="pf-tag">{w.catLabel}</div>
              <div className="pf-overlay">
                <div className="pf-t">{w.title}</div>
                <div className="pf-s">{w.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="muted" style={{ textAlign: "center", padding: 80 }}>
            По этому фильтру пока ничего нет.
          </div>
        )}
      </section>

      <section className="sect wrap reveal">
        <div style={{
          borderTop: "1px solid var(--card-border)",
          padding: "60px 0", textAlign: "center",
        }}>
          <div className="mono micro muted" style={{ marginBottom: 16 }}>◆ и ещё 220+ проектов в архиве</div>
          <h2 className="sect-title" style={{ maxWidth: "none", margin: "0 auto 24px" }}>
            Добавим ваш в этот список?
          </h2>
          <button className="btn btn-acid" onClick={() => router.push("/contact")}>
            Обсудить задачу →
          </button>
        </div>
      </section>
    </div>
  );
}
