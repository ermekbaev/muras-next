"use client";
import { useState } from "react";
import { BlobBG } from "@/components/graphics";
import { useReveal } from "@/components/useReveal";
import { SITE } from "@/lib/site";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  brief: string;
  services: string[];
  budget: string;
  deadline: string;
};

const emptyForm: FormState = {
  name: "", company: "", email: "", phone: "", brief: "",
  services: [], budget: "", deadline: "",
};

// Собираем текст заявки для WhatsApp (как в старом лендинге — заявка уходит
// менеджеру в WhatsApp, без бэкенда).
function buildWhatsAppMessage(f: FormState): string {
  const dash = "—";
  return [
    "Заявка с сайта MURAS BRAND",
    "",
    `Имя: ${f.name}`,
    `Компания: ${f.company || dash}`,
    `Email: ${f.email}`,
    `Телефон: ${f.phone || dash}`,
    "",
    `Услуги: ${f.services.join(", ") || dash}`,
    `Бюджет: ${f.budget || dash}`,
    `Сроки: ${f.deadline || dash}`,
    "",
    "Задача:",
    f.brief,
  ].join("\n");
}

export default function ContactPage() {
  useReveal();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const svcOpts = ["Объёмные буквы", "UV DTF", "UV-планшет", "DTF на одежде", "Вышивка", "Лазер", "Плоттер", "Монтаж автовышкой"];
  const budgets = ["до 50к", "50–150к", "150–500к", "500к+", "не знаю"];
  const deadlines = ["срочно ≤3 дней", "до 2 недель", "до месяца", "гибко"];

  const toggleSvc = (s: string) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "нужно имя";
    if (!form.email.trim()) e.email = "нужен email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "не похоже на email";
    if (!form.brief.trim() || form.brief.length < 10) e.brief = "опишите задачу подробнее (≥10 симв.)";
    if (form.services.length === 0) e.services = "выберите хотя бы одну услугу";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    // Open WhatsApp with the prefilled request. Called synchronously inside the
    // submit handler so the browser treats it as a user gesture (not a popup).
    const url = `${SITE.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4200);
    setForm(emptyForm);
  };

  return (
    <div>
      <BlobBG />

      {submitted && (
        <div className="toast on">
          ✓ Открываем WhatsApp с вашей заявкой — отправьте сообщение.
        </div>
      )}

      <section className="hero wrap" style={{ paddingBottom: 40 }}>
        <div className="hero-meta">
          <div>§ КОНТАКТЫ / ЗАЯВКА</div>
          <div>ПРИЁМ ЗАКАЗОВ · ПН–СБ 10:00–20:00</div>
          <div>RESPONSE ≤ 30 MIN</div>
        </div>
        <h1 className="hero-title reveal" style={{ fontSize: "clamp(48px, 7vw, 120px)" }}>
          <span className="line">Расскажите,</span>
          <span className="line"><em>что</em> нужно</span>
          <span className="line outline">сделать.</span>
        </h1>
        <p className="hero-sub reveal">
          Ответим в течение 30 минут в рабочее время. Расчёт бесплатный.
        </p>
      </section>

      <section className="sect wrap">
        <div className="form-wrap">
          <form className="reveal" onSubmit={submit} noValidate>
            <div className="form-row">
              <div className={`field ${errors.name ? "err" : ""}`}>
                <label>Имя *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Кирилл" />
                {errors.name && <div className="field-err">↳ {errors.name}</div>}
              </div>
              <div className="field">
                <label>Компания</label>
                <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Atelier Studio" />
              </div>
              <div className={`field ${errors.email ? "err" : ""}`}>
                <label>Email *</label>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                {errors.email && <div className="field-err">↳ {errors.email}</div>}
              </div>
              <div className="field">
                <label>Телефон</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+996 (___) __-__-__" />
              </div>
            </div>

            <div className={`field ${errors.services ? "err" : ""}`} style={{ marginTop: 12 }}>
              <label>Услуги *</label>
              <div className="service-pick">
                {svcOpts.map((s) => (
                  <button
                    type="button"
                    key={s}
                    className={`pick ${form.services.includes(s) ? "on" : ""}`}
                    onClick={() => toggleSvc(s)}
                  >
                    {form.services.includes(s) && "✓ "}
                    {s}
                  </button>
                ))}
              </div>
              {errors.services && <div className="field-err" style={{ marginTop: 10 }}>↳ {errors.services}</div>}
            </div>

            <div className="form-row" style={{ marginTop: 8 }}>
              <div className="field">
                <label>Бюджет</label>
                <div className="service-pick">
                  {budgets.map((b) => (
                    <button
                      type="button"
                      key={b}
                      className={`pick ${form.budget === b ? "on" : ""}`}
                      onClick={() => setForm({ ...form, budget: form.budget === b ? "" : b })}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>Сроки</label>
                <div className="service-pick">
                  {deadlines.map((d) => (
                    <button
                      type="button"
                      key={d}
                      className={`pick ${form.deadline === d ? "on" : ""}`}
                      onClick={() => setForm({ ...form, deadline: form.deadline === d ? "" : d })}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`field ${errors.brief ? "err" : ""}`}>
              <label>Кратко о задаче *</label>
              <textarea
                rows={4}
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                placeholder="Нужно 150 худи с принтом для конференции 15 мая..."
              />
              {errors.brief && <div className="field-err">↳ {errors.brief}</div>}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-acid">
                Отправить заявку →
              </button>
              <div className="mono small muted">
                ответим за 30 мин · без звонков до вашего согласия
              </div>
            </div>
          </form>

          <aside className="reveal">
            <div className="ct-card">
              <div className="ct-lbl">телефон</div>
              <div className="ct-val"><a href="tel:+996556301515">+996 (556) 30-15-15</a></div>
            </div>
            <div className="ct-card">
              <div className="ct-lbl">email</div>
              <div className="ct-val"><a href="mailto:muras.brand@gmail.com">muras.brand@gmail.com</a></div>
            </div>
            <div className="ct-card">
              <div className="ct-lbl">адрес студии</div>
              <div className="ct-val">г. Бишкек, ул. Шоокум, 2</div>
              <div className="mono small muted" style={{ marginTop: 6 }}>склад и производство в одном здании</div>
            </div>
            <div className="ct-card">
              <div className="ct-lbl">часы работы</div>
              <div className="ct-val">Пн–Сб · 10:00 — 20:00</div>
              <div className="mono small muted" style={{ marginTop: 6 }}>срочные заказы — по договорённости в выходные</div>
            </div>

            {/* Map placeholder */}
            <div style={{
              aspectRatio: "4/3", position: "relative", overflow: "hidden",
              borderRadius: "var(--d-radius)", border: "1px solid var(--card-border)",
              marginTop: 16,
            }}>
              <svg viewBox="0 0 400 300" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <defs>
                  <pattern id="mapgrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <rect width="30" height="30" fill="var(--card-bg)" />
                    <path d="M0 30L30 0" stroke="var(--card-border)" strokeWidth="0.5" />
                    <path d="M0 0L30 0M0 0L0 30" stroke="var(--card-border)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="400" height="300" fill="url(#mapgrid)" />
                <path d="M20 180 Q100 140, 200 170 T380 150" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
                <path d="M80 20 L80 280" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3" strokeDasharray="3 3" />
                <path d="M260 20 L260 280" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3" strokeDasharray="3 3" />
                <circle cx="200" cy="150" r="10" fill="var(--acid)" />
                <circle cx="200" cy="150" r="22" fill="none" stroke="var(--acid)" strokeWidth="1" opacity="0.5" />
                <circle cx="200" cy="150" r="40" fill="none" stroke="var(--acid)" strokeWidth="1" opacity="0.25" />
                <text x="220" y="145" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">MURAS</text>
                <text x="220" y="160" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">ул. Шоокум, 2</text>
                <text x="10" y="290" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5">42°52&apos;29&quot;N 74°36&apos;15&quot;E</text>
                <text x="390" y="20" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5" textAnchor="end">BISHKEK · KG</text>
              </svg>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ lite */}
      <section className="sect wrap">
        <div className="sect-hdr reveal">
          <div>
            <div className="sect-eyebrow">§ Частые вопросы</div>
            <h2 className="sect-title">Что обычно спрашивают</h2>
          </div>
        </div>
        <div className="reveal">
          {[
            ["01", "Делаете ли единичные заказы?", "Да. Минимальный тираж — 1 штука, даже для DTF и вышивки. Просто единица стоит дороже, чем десять."],
            ["02", "Нужен ли готовый макет?", "Не обязательно. Наш цифровой отдел сделает макет под производство, цветоделение и оцифровку вышивки."],
            ["03", "Выезжаете ли за пределы Бишкека?", "Да, с нашей автовышкой работаем по Бишкеку и области. Дальше — обсуждается."],
            ["04", "Сколько согласовывается вывеска?", "Производство 7–14 дней. Согласование с мэрией и собственниками — отдельно, можем сопровождать."],
          ].map(([n, q, a]) => (
            <details key={n} style={{
              borderTop: "1px solid var(--card-border)",
              padding: "24px 0", cursor: "pointer",
            }}>
              <summary style={{
                display: "flex", alignItems: "baseline", gap: 24,
                listStyle: "none", fontSize: "clamp(20px, 2vw, 28px)",
                fontWeight: 500, letterSpacing: "-0.02em",
              }}>
                <span className="mono small muted" style={{ flexShrink: 0 }}>{n}</span>
                <span style={{ flex: 1 }}>{q}</span>
                <span className="mono" style={{ fontSize: 18 }}>+</span>
              </summary>
              <div className="muted" style={{ marginTop: 12, marginLeft: 50, maxWidth: 680 }}>{a}</div>
            </details>
          ))}
          <div style={{ borderTop: "1px solid var(--card-border)" }} />
        </div>
      </section>
    </div>
  );
}
