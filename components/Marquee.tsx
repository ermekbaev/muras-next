import React from "react";

export default function Marquee({ items }: { items: string[] }) {
  const row = (
    <span>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {it}
          <em style={{ fontStyle: "normal", opacity: 0.5, margin: "0 40px" }}>◆</em>
        </React.Fragment>
      ))}
    </span>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
