"use client";
import { useRouter } from "next/navigation";
import { BlobBG, Rotor, Glyph, BlueprintProcess } from "@/components/graphics";
import Shot from "@/components/Shot";
import Marquee from "@/components/Marquee";
import { useReveal } from "@/components/useReveal";

export default function HomePage() {
  useReveal();
  const router = useRouter();

  const services = [
    { id: "volume", glyph: "volume", title: "Объёмные буквы + монтаж", body: "Композитные, световые, неоновые. Проект, производство, монтаж автовышкой 22 м.", tag: "01", span: true },
    { id: "uvdtf", glyph: "uvdtf", title: "UV DTF-печать", body: "Глянцевые наклейки на любую твёрдую поверхность — стекло, металл, пластик, дерево.", tag: "02", span: false },
    { id: "uv", glyph: "uv", title: "UV-планшетная печать", body: "Прямая печать на жёстких материалах до 2500×1300 мм. Белила и лак.", tag: "03", span: false },
    { id: "dtf", glyph: "dtf", title: "DTF-печать на одежде", body: "Эластичный, стойкий принт на хлопке, смесовых тканях, полиэстере.", tag: "04", span: false },
    { id: "embroidery", glyph: "embroidery", title: "Компьютерная вышивка", body: "6 голов, до 15 цветов. Шевроны, униформа, мерч, premium-отделка.", tag: "05", span: false },
    { id: "laser", glyph: "laser", title: "Лазерная резка и гравировка", body: "Акрил, фанера, кожа, картон. Поля до 1300×900 мм. Точность 0.1 мм.", tag: "06", span: false },
    { id: "plotter", glyph: "plotter", title: "Плоттерная резка", body: "Плёнка, винил, термотрансфер, магнит. Контурная резка с позиционированием.", tag: "07", span: false },
  ];

  return (
    <div className="page-home">
      <BlobBG />

      {/* HERO */}
      <section className="hero wrap">
        <div className="hero-meta">
          <div><span className="pill"><span className="pill-dot" /> Студия принимает заказы</span></div>
          <div>N 42°52′ · E 74°36′ · FRU</div>
          <div>VER. 2026.04</div>
        </div>

        <Rotor />

        <h1 className="hero-title reveal">
          <span className="line">Брендируем</span>
          <span className="line"><em>всё</em>, что</span>
          <span className="line outline">можно носить,</span>
          <span className="line">ставить и <em>видеть</em>.</span>
        </h1>
        <p className="hero-sub reveal">
          Одна студия — семь технологий. От шеврона на форму до 12-метровой вывески
          на фасаде. Проектируем, производим, устанавливаем.
        </p>
        <div className="hero-cta reveal">
          <button className="btn btn-acid" onClick={() => router.push("/contact")}>
            Получить расчёт
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <button className="btn btn-ghost" onClick={() => router.push("/portfolio")}>
            Смотреть работы · 240+
          </button>
        </div>

        <div className="hero-stats reveal">
          {[
            ["8", "лет в производстве"],
            ["240+", "выполненных проектов"],
            ["6", "голов на вышивальной машине"],
            ["22 м", "рабочая высота автовышки"],
          ].map(([k, l], i) => (
            <div key={i}>
              <div className="stat-k">{k}</div>
              <div className="stat-l">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee items={["Вышивка", "DTF", "UV", "Лазер", "Плоттер", "Объёмные буквы", "Монтаж", "UV DTF", "Гравировка"]} />

      {/* SERVICES */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ 01 · Услуги</div>
            <h2 className="sect-title">Семь способов сделать <em style={{ fontStyle: "italic", fontWeight: 400 }}>заметно</em></h2>
          </div>
          <button className="btn btn-ghost" onClick={() => router.push("/services")}>
            Вся линейка →
          </button>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`card reveal ${s.span ? "span-2" : ""}`}
              style={{ transitionDelay: `${i * 40}ms` }}
              onClick={() => router.push("/services")}
            >
              <div className="card-index mono">{s.tag} / 07</div>
              <div className="card-glyph"><Glyph name={s.glyph} /></div>
              <h3 className="card-title">{s.title}</h3>
              <p className="card-body">{s.body}</p>
              <span className="card-arrow">
                Подробнее
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
              {s.span && (
                <div className="card-shot">
                  <Shot src="/media/portfolio/letter.jpg" alt="Объёмные буквы" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ 02 · Процесс</div>
            <h2 className="sect-title">Как устроено производство</h2>
          </div>
          <div className="muted small" style={{ maxWidth: 360 }}>
            От брифа до установленной конструкции — пять этапов в одной студии.
            Без субподряда, с ответственностью за результат.
          </div>
        </div>
        <div className="reveal" style={{ color: "var(--fg)", opacity: 0.92, marginBottom: 40 }}>
          <BlueprintProcess />
        </div>

        <div className="process reveal">
          {[
            ["01", "Бриф", "Задача, сроки, бюджет. Подбираем технологию."],
            ["02", "Макет", "Препресс, цветоделение, утверждение."],
            ["03", "Производство", "6 технологий под одной крышей."],
            ["04", "Контроль", "QA 100% партии перед упаковкой."],
            ["05", "Отгрузка / монтаж", "Доставка, установка автовышкой."],
          ].map(([n, t, d]) => (
            <div key={n} className="step">
              <div className="step-n">STEP {n}</div>
              <div className="step-t">{t}</div>
              <div className="step-d">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ORNAMENT BAND — лента с кыргызским орнаментом со старого лендинга */}
      <div className="ornament-band reveal" aria-hidden="true">
        <div className="ornament-band__art" />
        <div className="ornament-band__veil" />
      </div>

      {/* BENTO / HIGHLIGHTS */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ 03 · Почему мы</div>
            <h2 className="sect-title">Всё <em style={{ fontStyle: "italic", fontWeight: 400 }}>под ключ</em> — без посредников</h2>
          </div>
        </div>

        <div className="bento reveal">
          <div className="bento-cell t" style={{ background: "var(--acid)", color: "#fff", borderColor: "var(--acid)" }}>
            <div className="mono micro">◆ full-cycle</div>
            <div>
              <div style={{ fontSize: "clamp(28px, 3.4vw, 52px)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1 }}>
                Дизайн, производство и монтаж — <em style={{ fontStyle: "italic", fontWeight: 400 }}>в одной команде</em>.
              </div>
              <div className="mono small" style={{ marginTop: 24, opacity: 0.7 }}>
                Никакой передачи макета подрядчикам. Ответственность одна.
              </div>
            </div>
          </div>
          <div className="bento-cell">
            <div className="mono micro muted">◆ 22 м</div>
            <div style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 0.95 }}>
              Собственная автовышка
            </div>
            <div className="mono small muted">AGP 22T — монтаж вывесок и букв без аренды техники</div>
          </div>
          <div className="bento-cell" style={{ overflow: "hidden" }}>
            <Shot src="/media/portfolio/royal-lezhak.jpg" alt="Брендированный мерч" />
            <div style={{
              position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
              background: "linear-gradient(transparent 30%, rgba(0,0,0,0.7))",
            }} />
            <div style={{ position: "relative", zIndex: 2, color: "#fff" }}>
              <div className="mono micro" style={{ opacity: 0.9 }}>◆ мерч-партия</div>
            </div>
            <div style={{ position: "relative", zIndex: 2, color: "#fff" }}>
              <div style={{ fontSize: 18, fontWeight: 500 }}>240 худи, 5 цветов</div>
              <div className="mono small" style={{ opacity: 0.8 }}>Отгрузка за 7 дней</div>
            </div>
          </div>
          <div className="bento-cell w">
            <div className="mono micro muted">◆ материалы</div>
            <div style={{ fontSize: "clamp(22px, 2.2vw, 32px)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Хлопок · полиэстер · акрил · фанера · металл · стекло · пластик ·<br /> композит · винил · кожа · ПВХ
            </div>
          </div>
          <div className="bento-cell">
            <div className="mono micro muted">◆ минимальный тираж</div>
            <div style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 0.95 }}>
              от 1 шт
            </div>
            <div className="mono small muted">индивидуальный заказ без минималки</div>
          </div>
        </div>
      </section>
    </div>
  );
}
