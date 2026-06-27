// SVG graphics: blobs, patterns, product placeholders, process diagrams
import React from "react";

// Purple blob background
export function BlobBG() {
  return (
    <div className="blob-bg" aria-hidden="true">
      <svg
        className="blob"
        style={{ width: 720, height: 720, left: "-10%", top: "-20%" }}
        viewBox="0 0 200 200"
      >
        <path
          fill="#881DF2"
          d="M40,-62C51,-54,58,-40,64,-26C70,-12,74,2,70,14C66,26,54,37,41,48C27,59,13,71,-3,75C-19,79,-37,76,-49,66C-61,56,-66,40,-68,24C-70,8,-68,-9,-62,-24C-55,-39,-44,-52,-31,-60C-18,-68,-3,-70,11,-70C26,-70,30,-70,40,-62Z"
          transform="translate(100 100)"
        />
      </svg>
      <svg
        className="blob"
        style={{ width: 560, height: 560, right: "-5%", bottom: "-15%", animationDelay: "-6s" }}
        viewBox="0 0 200 200"
      >
        <path
          fill="#C9A3FF"
          d="M47,-60C59,-50,66,-33,69,-17C72,-1,71,14,64,27C56,40,41,52,25,60C8,68,-11,72,-28,66C-45,60,-61,44,-67,26C-73,8,-69,-12,-60,-28C-51,-44,-37,-57,-22,-64C-7,-71,9,-73,23,-71C37,-69,35,-70,47,-60Z"
          transform="translate(100 100)"
        />
      </svg>
    </div>
  );
}

// Hero rotating badge / stamp
export function Rotor() {
  return (
    <div className="rotor" aria-hidden="true">
      <svg viewBox="0 0 400 400" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <path id="rotor-text" d="M 200,200 m -170,0 a 170,170 0 1,1 340,0 a 170,170 0 1,1 -340,0" />
        </defs>
        <g className="spin-slow">
          <text fontFamily="JetBrains Mono" fontSize="13" fill="currentColor">
            <textPath href="#rotor-text" textLength="1045" lengthAdjust="spacingAndGlyphs">
              ВЫШИВКА · DTF · UV · ЛАЗЕР · ПЛОТТЕР · ОБЪЁМНЫЕ БУКВЫ · МОНТАЖ ·
            </textPath>
          </text>
        </g>
      </svg>
      <svg viewBox="0 0 400 400" style={{ position: "absolute", inset: "18%" }}>
        <g className="spin-rev">
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" opacity="0.5" />
          <circle cx="200" cy="200" r="108" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          {Array.from({ length: 60 }).map((_, i) => {
            const a = (i / 60) * Math.PI * 2;
            const r1 = 80,
              r2 = i % 5 === 0 ? 95 : 88;
            return (
              <line
                key={i}
                x1={200 + Math.cos(a) * r1}
                y1={200 + Math.sin(a) * r1}
                x2={200 + Math.cos(a) * r2}
                y2={200 + Math.sin(a) * r2}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.5"
              />
            );
          })}
        </g>
      </svg>
      <svg viewBox="0 0 400 400" style={{ position: "absolute", inset: 0 }}>
        <g fontFamily="JetBrains Mono" fontSize="11" fill="currentColor" textAnchor="middle">
          <text x="200" y="190" fontSize="10" opacity="0.7" letterSpacing="2">BRAND · EST. 2018</text>
          <text x="200" y="214" fontSize="28" fontWeight="500" letterSpacing="-1" fontFamily="Space Grotesk">MURAS</text>
          <text x="200" y="234" fontSize="9" opacity="0.5" letterSpacing="3">BRANDING ATELIER</text>
        </g>
      </svg>
    </div>
  );
}

export type Tint = "violet" | "acid" | "ink" | "glow" | "paper";

// Placeholder for product/photo — striped
export function ProductShot({
  code = "SHOT-001",
  label = "PRODUCT SHOT",
  tint = "violet",
  hue = 0,
  noLabel = false,
}: {
  code?: string;
  label?: string;
  tint?: Tint | string;
  hue?: number;
  noLabel?: boolean;
}) {
  const tints: Record<Tint, { bg: string; ink: string }> = {
    violet: { bg: "linear-gradient(135deg, #881DF2, #5D0FB0)", ink: "#FFF" },
    acid: { bg: "linear-gradient(135deg, #881DF2, #5D0FB0)", ink: "#FFF" },
    ink: { bg: "linear-gradient(135deg, #1A1226, #0E0918)", ink: "#F4EFFF" },
    glow: { bg: "linear-gradient(135deg, #C9A3FF, #881DF2)", ink: "#0E0918" },
    paper: { bg: "linear-gradient(135deg, #F4EFFF, #E3D6FF)", ink: "#0E0918" },
  };
  const t = tints[tint as Tint] || tints.violet;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: t.bg,
        color: t.ink,
        overflow: "hidden",
      }}
    >
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} preserveAspectRatio="none">
        <defs>
          <pattern
            id={`stripe-${code}`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${45 + hue})`}
          >
            <rect width="8" height="8" fill="transparent" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.12" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#stripe-${code})`} />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: "14px",
          border: "1px dashed currentColor",
          opacity: 0.35,
          borderRadius: 6,
        }}
      />
      {!noLabel && (
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            fontFamily: "JetBrains Mono",
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            opacity: 0.75,
          }}
        >
          ▸ {label}
        </div>
      )}
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          fontFamily: "JetBrains Mono",
          fontSize: 10,
          letterSpacing: "0.1em",
          opacity: 0.6,
        }}
      >
        [{code}]
      </div>
    </div>
  );
}

// Glyph icons for services — line/technical style
export function Glyph({ name }: { name: string }) {
  const s = 28,
    c = "currentColor",
    sw = 1.4;
  const icons: Record<string, React.JSX.Element> = {
    embroidery: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <circle cx="16" cy="16" r="11" />
        <circle cx="16" cy="16" r="5" />
        <path d="M5 16h22M16 5v22" strokeDasharray="2 2" />
      </svg>
    ),
    dtf: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <path d="M8 6l-3 8v12h22V14l-3-8" strokeLinejoin="round" />
        <path d="M8 6h16M12 6v4M20 6v4" />
        <circle cx="16" cy="18" r="3" />
      </svg>
    ),
    uv: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <rect x="4" y="10" width="24" height="14" rx="1" />
        <path d="M8 10V6h16v4M4 24l4 3h16l4-3" />
        <circle cx="16" cy="17" r="2" fill={c} />
      </svg>
    ),
    uvdtf: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <circle cx="12" cy="14" r="6" />
        <circle cx="20" cy="18" r="6" />
        <path d="M4 28h24" />
      </svg>
    ),
    laser: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <path d="M16 4v10M12 14h8l-4 14z" strokeLinejoin="round" />
        <path d="M10 22l-4 4M22 22l4 4" strokeDasharray="2 2" />
      </svg>
    ),
    plotter: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <path d="M5 9l5 3M5 23l5-3M10 12v8M10 12l18-4M10 20l18 4" strokeLinejoin="round" />
        <circle cx="10" cy="16" r="2" fill={c} stroke="none" />
      </svg>
    ),
    volume: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <path d="M6 26V10l6-4h14v16l-6 4H6z" strokeLinejoin="round" />
        <path d="M6 10h14v16M20 6v4" />
      </svg>
    ),
    lift: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <path d="M4 28h8M6 28v-6l8-12h4v-4h6v4l-4 4v6M12 22l6 6" />
        <circle cx="6" cy="28" r="2" fill={c} stroke="none" />
        <circle cx="12" cy="28" r="2" fill={c} stroke="none" />
      </svg>
    ),
    print: (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke={c} strokeWidth={sw}>
        <rect x="6" y="11" width="20" height="10" rx="1" />
        <path d="M10 11V5h12v6M10 21v6h12v-6" />
        <circle cx="22" cy="16" r="1" fill={c} />
      </svg>
    ),
  };
  return icons[name] || icons.print;
}

// Blueprint process diagram (SVG)
export function BlueprintProcess() {
  return (
    <svg viewBox="0 0 1200 260" style={{ width: "100%", height: "auto" }}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
        </marker>
      </defs>
      <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.9">
        <rect x="20" y="100" width="120" height="60" rx="4" />
        <text x="80" y="130" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="currentColor">BRIEF.AI</text>
        <text x="80" y="146" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">input</text>

        <path d="M140 130 L200 130" markerEnd="url(#arr)" strokeDasharray="3 3" />

        <rect x="200" y="80" width="160" height="100" rx="4" />
        <text x="280" y="110" textAnchor="middle" fontFamily="Space Grotesk" fontSize="14" fill="currentColor">Препресс</text>
        <text x="280" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">макет · цвет · разделение</text>
        <line x1="200" y1="150" x2="360" y2="150" strokeDasharray="2 2" opacity="0.4" />
        <text x="280" y="168" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5">2–4 часа</text>

        <path d="M360 130 L420 130" markerEnd="url(#arr)" strokeDasharray="3 3" />

        <rect x="420" y="80" width="160" height="100" rx="4" />
        <text x="500" y="110" textAnchor="middle" fontFamily="Space Grotesk" fontSize="14" fill="currentColor">Печать / резка</text>
        <text x="500" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">6 технологий</text>
        <line x1="420" y1="150" x2="580" y2="150" strokeDasharray="2 2" opacity="0.4" />
        <text x="500" y="168" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5">от 1 дня</text>

        <path d="M580 130 L640 130" markerEnd="url(#arr)" strokeDasharray="3 3" />

        <rect x="640" y="80" width="160" height="100" rx="4" />
        <text x="720" y="110" textAnchor="middle" fontFamily="Space Grotesk" fontSize="14" fill="currentColor">QA · упаковка</text>
        <text x="720" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">проверка 100%</text>

        <path d="M800 130 L860 130" markerEnd="url(#arr)" strokeDasharray="3 3" />

        <rect x="860" y="80" width="160" height="100" rx="4" />
        <text x="940" y="110" textAnchor="middle" fontFamily="Space Grotesk" fontSize="14" fill="currentColor">Монтаж</text>
        <text x="940" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">автовышка 22м</text>

        <path d="M1020 130 L1080 130" markerEnd="url(#arr)" strokeDasharray="3 3" />

        <circle cx="1120" cy="130" r="28" />
        <text x="1120" y="134" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">DONE</text>

        <line x1="20" y1="220" x2="1150" y2="220" opacity="0.3" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={20 + i * 102.7} y1="220" x2={20 + i * 102.7} y2={i % 3 === 0 ? 228 : 224} opacity="0.3" />
        ))}
        <text x="20" y="245" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5">t0</text>
        <text x="1135" y="245" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5" textAnchor="end">t·complete</text>
      </g>
    </svg>
  );
}
