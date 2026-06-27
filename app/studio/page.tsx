"use client";
import { useState } from "react";
import Image from "next/image";
import { BlobBG } from "@/components/graphics";
import Shot from "@/components/Shot";
import VideoModal from "@/components/VideoModal";
import { useReveal } from "@/components/useReveal";

export default function StudioPage() {
  useReveal();
  const [video, setVideo] = useState<string | null>(null);

  const equipment: [string, string, string, string][] = [
    ["01", "UV DTF принтер", "Печать на акриле, металле, стекле, дереве", "UV DTF"],
    ["02", "DTF принтер", "Печать на ткани через плёнку + термопресс", "DTF"],
    ["03", "UV планшетный принтер", "Прямая печать на плоских материалах", "UV"],
    ["04", "Лазерный станок", "Резка и гравировка с высокой точностью", "ЛАЗЕР"],
    ["05", "Компьютерная вышивальная машина", "Вышивка логотипов · до 12 цветов нити", "ВЫШИВКА"],
    ["06", "Эко-сольвентная печать EKOSOL", "Баннеры, постеры, интерьерная графика", "ПЕЧАТЬ"],
    ["07", "Плоттер", "Контурная резка виниловой плёнки", "ПЛОТТЕР"],
    ["08", "Автовышка 12 м", "Монтаж наружной рекламы на высоте", "МОНТАЖ"],
  ];

  const clients = [
    "mbank", "mbusiness", "auca", "kgma", "mvd", "silk-way",
    "royal", "epic", "imarat", "karat", "red-express", "planeta-doors",
  ];

  return (
    <div>
      <BlobBG />

      {video && <VideoModal src={video} onClose={() => setVideo(null)} />}

      <section className="hero wrap" style={{ paddingBottom: 40 }}>
        <div className="hero-meta">
          <div>§ О СТУДИИ</div>
          <div>MURAS BRAND STUDIO · БИШКЕК</div>
          <div>EST. 2018 · 480 м²</div>
        </div>
        <h1 className="hero-title reveal" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
          <span className="line">480 м² под</span>
          <span className="line"><em>одной</em> крышей.</span>
          <span className="line outline">Без субподряда.</span>
        </h1>
        <p className="hero-sub reveal">
          Всё оборудование, операторы и логистика — внутри студии.
          Вы общаетесь с одним проект-менеджером от брифа до монтажа.
        </p>
      </section>

      {/* Wide production shot */}
      <section className="wrap reveal">
        <div style={{
          aspectRatio: "21/9", position: "relative", overflow: "hidden",
          borderRadius: "var(--d-radius)", border: "1px solid var(--card-border)",
        }}>
          <Shot src="/media/video/high-precision-printing-preview.jpg" alt="Производственный цех MURAS BRAND" priority />
          <button
            className="play-btn"
            onClick={() => setVideo("/media/video/high-precision-printing.mp4")}
            aria-label="Смотреть видео производства"
          >
            <span>▶</span>
          </button>
          <div style={{
            position: "absolute", left: 24, bottom: 24, color: "#fff", zIndex: 4,
            fontFamily: "JetBrains Mono", fontSize: 11, letterSpacing: "0.1em",
            textTransform: "uppercase", opacity: 0.9,
            display: "flex", gap: 20,
            textShadow: "0 2px 12px rgba(0,0,0,0.6)",
          }}>
            <div>BISHKEK</div>
            <div>·</div>
            <div>8 ПОСТОВ</div>
            <div>·</div>
            <div>ПОЛНЫЙ ЦИКЛ</div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="sect wrap">
        <div className="grid reveal stat-cards">
          {[
            ["8", "лет опыта", "с 2018 года"],
            ["480", "квадратных метров", "производство + склад"],
            ["8", "линий производства", "под одной крышей"],
            ["240+", "реализованных проектов", "включая 40+ фасадов"],
          ].map(([k, l, s], i) => (
            <div key={i} className="card reveal">
              <div className="card-index mono">0{i + 1}</div>
              <div style={{ fontSize: "clamp(48px, 6vw, 88px)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1, marginTop: 20, marginBottom: 12 }}>{k}</div>
              <div style={{ fontSize: 16, marginBottom: 4 }}>{l}</div>
              <div className="muted small">{s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment list */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ Оборудование</div>
            <h2 className="sect-title">Парк техники</h2>
          </div>
          <div className="muted small" style={{ maxWidth: 360 }}>
            8 производственных линий + собственная автовышка.
            Обслуживание и калибровка — регулярно.
          </div>
        </div>

        <div className="eq-list reveal">
          {equipment.map(([n, name, spec, type]) => (
            <div key={n} className="eq-row">
              <div className="eq-n">№ {n}</div>
              <div className="eq-name">{name}</div>
              <div className="eq-spec">{spec}</div>
              <div className="eq-type mono">{type}</div>
              <div className="mono muted small">ACTIVE ●</div>
            </div>
          ))}
        </div>
      </section>

      {/* Autovyshka spotlight */}
      <section className="sect wrap reveal">
        <div style={{
          position: "relative", display: "flex", alignItems: "center",
          minHeight: "clamp(440px, 52vw, 600px)",
          overflow: "hidden",
          border: "1px solid var(--card-border)", borderRadius: "var(--d-radius)",
        }}>
          {/* фото-фон */}
          <Image
            src="/media/equipments/auto-new.png"
            alt="Автовышка для монтажа рекламы"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "right center" }}
          />
          {/* затемняющий градиент слева для читаемости текста */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(100deg, var(--bg) 0%, color-mix(in oklab, var(--bg) 86%, transparent) 44%, transparent 74%)",
          }} />
          {/* контент */}
          <div style={{ position: "relative", maxWidth: 560, padding: "clamp(28px, 4vw, 60px)" }}>
            <div className="mono micro muted" style={{ marginBottom: 16 }}>◆ ЭКСКЛЮЗИВНО</div>
            <h2 style={{ fontSize: "clamp(36px, 4.5vw, 68px)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 0.95, marginBottom: 24 }}>
              Собственная <em style={{ fontStyle: "italic", fontWeight: 400 }}>автовышка</em>
            </h2>
            <p className="muted" style={{ marginBottom: 24, maxWidth: 480 }}>
              Рабочая высота до 12 метров. Не арендуем спецтехнику —
              монтаж вывесок и объёмных букв выполняется нашей бригадой
              в оговорённый день без переносов.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 420 }}>
              {[["12 м", "высота подъёма"], ["200 кг", "грузоподъём люльки"], ["220V", "питание на люльке"], ["от 1500", "сом/час"]].map(([k, v]) => (
                <div key={k} style={{ padding: "12px 0", borderTop: "1px solid var(--card-border)" }}>
                  <div style={{ fontSize: 22, fontWeight: 500 }}>{k}</div>
                  <div className="mono small muted">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients / trust */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ Клиенты</div>
            <h2 className="sect-title">С нами работают</h2>
          </div>
        </div>
        <div className="reveal clients-grid">
          {clients.map((name) => (
            <div key={name} className="clients-cell">
              <div className="clients-logo">
                <Image
                  src={`/media/logo/${name}.svg`}
                  alt={name}
                  fill
                  unoptimized
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
