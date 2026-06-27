"use client";
import { useEffect } from "react";

// Fullscreen lightbox that plays a process video. Close on overlay click or Esc.
export default function VideoModal({
  src,
  onClose,
}: {
  src: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="vmodal" onClick={onClose}>
      <button className="vmodal-close" onClick={onClose} aria-label="Закрыть">
        ✕
      </button>
      <video src={src} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
