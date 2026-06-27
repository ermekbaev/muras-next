"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BlobBG, Glyph } from "@/components/graphics";
import Shot from "@/components/Shot";
import VideoModal from "@/components/VideoModal";
import { useReveal } from "@/components/useReveal";

// Process video per technology (by tag).
const videos: Record<string, string> = {
  "01": "/media/video/auto-towermp4.mp4",
  "02": "/media/video/uv-dtf.mp4",
  "03": "/media/video/uv-table.mp4",
  "04": "/media/video/dtf.MOV",
  "05": "/media/video/embroidery.mp4",
  "06": "/media/video/laser-cutting.mp4",
  "07": "/media/video/plotter-cutting.mp4",
};

type Service = {
  tag: string;
  glyph: string;
  name: string;
  lead: string;
  specs: [string, string][];
  img: string;
};

export default function ServicesPage() {
  useReveal();
  const router = useRouter();
  const [video, setVideo] = useState<string | null>(null);

  const services: Service[] = [
    {
      tag: "01", glyph: "volume",
      name: "Объёмные буквы + монтаж автовышкой",
      lead: "Фасадные вывески, интерьерные буквы, короба, световые конструкции. Проектирование, согласование, производство и установка — под ключ.",
      specs: [
        ["Материалы", "Акрил, композит, нержавейка, пенопласт"],
        ["Высота букв", "от 50 мм до 3 000 мм"],
        ["Подсветка", "Контражур, лицевая, боковая, неон-флекс"],
        ["Монтаж", "Собственная автовышка, высота до 12 м"],
        ["Срок", "5–14 дней включая монтаж"],
      ],
      img: "/media/cards/volumetric_letters.png",
    },
    {
      tag: "02", glyph: "uvdtf",
      name: "UV DTF-печать",
      lead: "Переводные наклейки с белой подложкой. Наносятся на любую твёрдую ровную поверхность и выглядят как прямая печать.",
      specs: [
        ["Поверхности", "Стекло, металл, пластик, дерево, керамика"],
        ["Тираж", "от 1 шт до 10 000+"],
        ["Стойкость", "Не боится воды, УФ до 2 лет на улице"],
        ["Максимум", "600 × ∞ мм (рулон)"],
      ],
      img: "/media/video/uv-dtf-preview.jpg",
    },
    {
      tag: "03", glyph: "uv",
      name: "UV-планшетная печать",
      lead: "Прямая УФ-печать на жёстких материалах с мгновенной полимеризацией. Белила, лак, текстурная печать с рельефом.",
      specs: [
        ["Рабочее поле", "2 500 × 1 300 мм"],
        ["Толщина", "до 100 мм"],
        ["Цвета", "CMYK + White + Varnish"],
        ["Разрешение", "до 1 440 dpi"],
      ],
      img: "/media/video/uv-table-preview.jpg",
    },
    {
      tag: "04", glyph: "dtf",
      name: "DTF-печать на одежде",
      lead: "Эластичный трансфер, выдерживающий 50+ стирок. Любой цвет ткани, мелкие детали, фотопринт.",
      specs: [
        ["Ткани", "Хлопок, полиэстер, смеска, ТС"],
        ["Размер принта", "до A2 за раз"],
        ["Цвета", "Полноцвет + белила"],
        ["Тираж", "от 1 шт"],
      ],
      img: "/media/video/dtf-preview.jpg",
    },
    {
      tag: "05", glyph: "embroidery",
      name: "Компьютерная вышивка",
      lead: "Премиальная отделка для униформы, шевронов, поло, кепок. Собственный цифровой отдел — оцифровываем ваш логотип.",
      specs: [
        ["Цвета", "до 12 цветов нити"],
        ["Поле вышивки", "360 × 500 мм"],
        ["Нитки", "Madeira, Gunold"],
        ["Оцифровка", "входит в стоимость"],
      ],
      img: "/media/video/embroidery-preview.jpg",
    },
    {
      tag: "06", glyph: "laser",
      name: "Лазерная резка и гравировка",
      lead: "CO₂ лазер для точного реза и гравировки. Подходит для тары, сувенирки, элементов декора, трафаретов.",
      specs: [
        ["Материалы", "Акрил, фанера, картон, кожа, ткань, МДФ"],
        ["Поле", "1 300 × 900 мм"],
        ["Толщина реза", "до 20 мм"],
        ["Точность", "± 0,1 мм"],
      ],
      img: "/media/video/laser-cutting-preview.jpg",
    },
    {
      tag: "07", glyph: "plotter",
      name: "Плоттерная резка",
      lead: "Контурная резка плёнок и винила с позиционированием по меткам. Для наклеек, декоров, термотрансфера на одежду.",
      specs: [
        ["Материалы", "Оракал, flex, flock, магнит, ПВХ"],
        ["Ширина", "до 1 360 мм"],
        ["Тираж", "от 1 до 10 000 шт"],
        ["Доп.", "Выборка облоя, монтажная плёнка"],
      ],
      img: "/media/video/plotter-cutting-preview.jpg",
    },
  ];

  return (
    <div>
      <BlobBG />

      {video && <VideoModal src={video} onClose={() => setVideo(null)} />}

      {/* Intro */}
      <section className="hero wrap" style={{ paddingBottom: 40 }}>
        <div className="hero-meta">
          <div>§ УСЛУГИ / 07 ТЕХНОЛОГИЙ</div>
          <div>TECHNICAL CATALOGUE</div>
          <div>2026.04 · REV-12</div>
        </div>
        <h1 className="hero-title reveal" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
          <span className="line">Семь технологий.</span>
          <span className="line"><em>Одна студия.</em></span>
        </h1>
        <p className="hero-sub reveal">
          Каждая услуга — с собственным оборудованием, операторами и контролем качества.
          Ниже — параметры, материалы и ориентиры по срокам.
        </p>
      </section>

      {/* Service rows */}
      {services.map((s, i) => (
        <section
          key={s.tag}
          className="sect wrap reveal"
          style={{ borderTop: "1px solid var(--card-border)" }}
        >
          <div className={`svc-row ${i % 2 === 0 ? "" : "alt"}`}>
            <div className="svc-text">
              <div className="mono micro muted" style={{ marginBottom: 16 }}>
                § {s.tag} · технология
              </div>
              <div className="svc-head">
                <div className="card-glyph svc-glyph">
                  <Glyph name={s.glyph} />
                </div>
                <h2 className="svc-name">{s.name}</h2>
              </div>
              <p className="svc-lead">{s.lead}</p>
              <div className="svc-specs">
                {s.specs.map(([k, v]) => (
                  <div key={k} className="svc-spec">
                    <div className="mono micro muted">{k}</div>
                    <div className="svc-spec-v">{v}</div>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={() => router.push("/contact")}>
                Заказать {s.name.toLowerCase().split(" ")[0]} →
              </button>
            </div>

            <div className="svc-media">
              <Shot src={s.img} alt={s.name} />
              {videos[s.tag] && (
                <button
                  className="play-btn"
                  onClick={() => setVideo(videos[s.tag])}
                  aria-label={`Смотреть видео: ${s.name}`}
                >
                  <span>▶</span>
                </button>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="sect wrap reveal" style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2 className="sect-title" style={{ maxWidth: "none", margin: "0 auto 24px" }}>
          Не уверены, какая <em style={{ fontStyle: "italic", fontWeight: 400 }}>технология</em> подойдёт?
        </h2>
        <p className="muted" style={{ maxWidth: 520, margin: "0 auto 32px" }}>
          Расскажите задачу — предложим оптимальное сочетание печати, вышивки и резки.
        </p>
        <button className="btn btn-acid" onClick={() => router.push("/contact")}>
          Получить консультацию →
        </button>
      </section>
    </div>
  );
}
