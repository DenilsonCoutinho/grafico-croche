"use client";
import { useEffect, useRef } from "react";

// "Como funciona" na prática: gravação de tela do app, sem som, repetindo como um GIF.
// Só baixa e toca quando aparece na tela, para não deixar o começo da página mais lento.
export function VideoComo() {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (quieto) { el.controls = true; return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.preload = "auto"; el.play().catch(() => { el.controls = true; }); }
      else el.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="video-como">
      <video ref={v} src="/como-funciona.mp4" poster="/como-funciona.jpg" muted loop playsInline preload="none" width={480} height={1040}
        aria-label="Vídeo do app: escolher a foto, marcar a parte, escolher o tamanho, o gráfico pronto, as cores de linha e a receita carreira por carreira" />
    </figure>
  );
}
