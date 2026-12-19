"use client";
import { useEffect, useRef, useState } from "react";

const FOTOS = [
  { src: "/exemplos/app-vs-peca-gato-900.webp", p: "/exemplos/app-vs-peca-gato-600.webp", nome: "Gato", alt: "À esquerda, o gráfico do gato no app Desenho em Crochê. À direita, a tapeçaria pronta, feita com esse gráfico." },
  { src: "/exemplos/app-vs-peca-cachorro-900.webp", p: "/exemplos/app-vs-peca-cachorro-600.webp", nome: "Cachorro", alt: "À esquerda, o gráfico do cachorrinho no app Desenho em Crochê. À direita, a tapeçaria pronta, feita com esse gráfico." },
];

// Topo da página: o gráfico do app e a peça pronta. Arrasta para o lado; passa sozinho uma vez para mostrar que tem mais.
export function Prova() {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const mexeu = useRef(false);

  const ir = (i: number) => {
    const t = trilho.current;
    if (!t) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: (t.children[i] as HTMLElement).offsetLeft - t.offsetLeft, behavior: quieto ? "auto" : "smooth" });
  };

  useEffect(() => {
    const t = trilho.current;
    if (!t) return;
    const aoRolar = () => setAtual(Math.round(t.scrollLeft / (t.scrollWidth / FOTOS.length)));
    const parar = () => (mexeu.current = true);
    t.addEventListener("scroll", aoRolar, { passive: true });
    t.addEventListener("pointerdown", parar);
    t.addEventListener("touchstart", parar, { passive: true });
    const id = setTimeout(() => {
      if (!mexeu.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) ir(1);
    }, 1700);
    return () => {
      clearTimeout(id);
      t.removeEventListener("scroll", aoRolar);
      t.removeEventListener("pointerdown", parar);
      t.removeEventListener("touchstart", parar);
    };
  }, []);

  return (
    <div className="prova">
      <div className="prova-trilho" ref={trilho} data-ampliar aria-label="Gráfico no app e peça pronta">
        {FOTOS.map((f, i) => (
          <figure key={f.src} className="prova-foto">
            {/* Fotos leves (WebP): o celular baixa a de 600 px; a primeira carrega antes de tudo. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} srcSet={`${f.p} 600w, ${f.src} 900w`} sizes="(max-width: 520px) 92vw, 460px" width={900} height={807} alt={f.alt}
              loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} decoding={i === 0 ? "sync" : "async"} />
          </figure>
        ))}
      </div>
      <p className="prova-funciona">Funciona com foto de pet, pessoa ou desenho.</p>
      <div className="prova-pontos">
        {FOTOS.map((f, i) => (
          <button key={f.nome} type="button" aria-label={`Ver o ${f.nome.toLowerCase()}`} aria-current={atual === i} onClick={() => { mexeu.current = true; ir(i); }} />
        ))}
      </div>
    </div>
  );
}
