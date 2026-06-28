"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const items = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/studio", label: "Студия" },
  { href: "/contact", label: "Контакты" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll while the mobile menu is open (links close it on click).
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="hdr">
        <div className="hdr-inner">
        <Link className="logo" href="/">
          <Image
            className="brand-logo"
            src="/logo.svg"
            alt="MURAS BRAND STUDIO"
            width={36}
            height={36}
            unoptimized
            priority
          />
          <span>MURAS</span>
          <span className="mono muted small" style={{ marginLeft: 4 }}>
            brand studio
          </span>
        </Link>
        <nav className="nav">
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={pathname === it.href ? "active" : ""}
            >
              {it.label}
            </Link>
          ))}
        </nav>
        <div className="hdr-right">
          <Link className="btn btn-primary" href="/contact">
            Обсудить проект
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <button
            className="mm-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Закрыть меню"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={pathname === it.href ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {it.label}
            </Link>
          ))}
          <Link
            className="btn btn-acid"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Обсудить проект
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      )}
    </>
  );
}
