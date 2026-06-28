import Link from "next/link";
import Image from "next/image";

const navItems: { href: string; label: string }[] = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/studio", label: "Студия" },
  { href: "/contact", label: "Контакты" },
];

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-inner">
        <div className="ftr-huge">
          Сделаем <em>заметно.</em>
        </div>
        <div className="ftr-top">
          <div>
            <div className="logo" style={{ marginBottom: 16 }}>
              <Image
                className="brand-logo"
                src="/logo.svg"
                alt="MURAS BRAND STUDIO"
                width={36}
                height={36}
                unoptimized
              />
              <span>MURAS BRAND STUDIO</span>
            </div>
            <div className="muted small" style={{ maxWidth: 320 }}>
              Студия брендирования полного цикла. Вышивка, печать, резка,
              объёмные буквы, монтаж автовышкой.
            </div>
          </div>
          <div>
            <div className="micro muted" style={{ marginBottom: 12 }}>
              Навигация
            </div>
            {navItems.map((p) => (
              <div key={p.href} style={{ marginBottom: 6 }}>
                <Link href={p.href}>{p.label}</Link>
              </div>
            ))}
          </div>
          <div>
            <div className="micro muted" style={{ marginBottom: 12 }}>
              Контакты
            </div>
            <div style={{ marginBottom: 6 }}>
              <a href="tel:+996556301515">+996 (556) 30-15-15</a>
            </div>
            <div style={{ marginBottom: 6 }}>
              <a href="mailto:muras.brand@gmail.com">muras.brand@gmail.com</a>
            </div>
            <div style={{ marginBottom: 6 }} className="muted small">
              г. Бишкек, ул. Шоокум, 2
            </div>
          </div>
          <div>
            <div className="micro muted" style={{ marginBottom: 12 }}>
              Соц. сети
            </div>
            {[
              { label: "Instagram", href: "https://www.instagram.com/murasbrand.kg" },
              { label: "WhatsApp", href: "https://wa.me/996556301515" },
            ].map((s) => (
              <div key={s.label} style={{ marginBottom: 6 }}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">↗ {s.label}</a>
              </div>
            ))}
          </div>
        </div>
        <div className="ftr-bot">
          <div>© 2026 MURAS BRAND STUDIO · ALL RIGHTS RESERVED</div>
          <div>MADE WITH NEEDLE · INK · LASER</div>
        </div>
      </div>
    </footer>
  );
}
