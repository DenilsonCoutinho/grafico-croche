"use client";
import { useEffect, useRef, useState } from "react";

// Toque numa foto de exemplo (ou na do topo) e ela abre grande na tela.
export function Ampliar() {
  const [foto, setFoto] = useState<{ src: string; alt: string } | null>(null);
  const fechar = useRef<HTMLButtonElement>(null);
  const volta = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const abrir = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest?.("[data-ampliar] img") as HTMLImageElement | null;
      if (!img) return;
      volta.current = img;
      setFoto({ src: img.currentSrc || img.src, alt: img.alt });
    };
    document.addEventListener("click", abrir);
    return () => document.removeEventListener("click", abrir);
  }, []);

  useEffect(() => {
    if (!foto) return;
    fechar.current?.focus();
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setFoto(null);
    document.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", tecla);
      volta.current?.focus?.();
    };
  }, [foto]);

  if (!foto) return null;
  return (
    <div className="ampliada" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={() => setFoto(null)}>
      <button ref={fechar} type="button" className="ampliada-x" aria-label="Fechar foto">×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={foto.src} alt={foto.alt} onClick={(e) => e.stopPropagation()} />
      {foto.alt && <p>{foto.alt}</p>}
    </div>
  );
}
