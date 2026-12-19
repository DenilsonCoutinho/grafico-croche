"use client";
import { useEffect, useState } from "react";
import { LinkCompra, Parcela, Preco } from "./contador";

// Botão de compra fixo embaixo, no celular. Some enquanto outro botão de compra da página está na tela, para não repetir.
export function BarraCompra() {
  const [mostra, setMostra] = useState(false);
  useEffect(() => {
    const visiveis = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      setMostra(visiveis.size === 0);
    }, { rootMargin: "-50px 0px -10px 0px" });
    document.querySelectorAll(".comprar[data-onde]").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`barra-compra${mostra ? " visivel" : ""}`} inert={!mostra}>
      <p><b><Parcela /></b><span>ou <Preco /> · pagamento único</span></p>
      <LinkCompra className="botao comprar">Quero o meu</LinkCompra>
    </div>
  );
}
