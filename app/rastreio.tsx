"use client";
import { useEffect } from "react";

type Fbq = (...args: unknown[]) => void;

// Eventos do Pixel da Meta na página de vendas
export function Rastreio() {
  useEffect(() => {
    const fbq = () => (window as unknown as { fbq?: Fbq }).fbq;
    // Versão do teste A/B: quiz ou página de vendas (vai para o Pixel, o Clarity e a Kiwify)
    const versao = document.querySelector(".quiz") ? "quiz" : "pagina";
    const w = window as unknown as { clarity?: (...a: unknown[]) => void };
    const marca = () => { try { w.clarity?.("set", "versao", versao); } catch {} };
    marca(); setTimeout(marca, 2500);
    fbq()?.("track", "ViewContent", { content_name: "Desenho em Crochê", value: 59.9, currency: "BRL", versao });
    const clique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (a && a.href.includes("pay.kiwify.com.br")) {
        // "src" aparece no relatório de vendas da Kiwify: dá para ver de qual versão veio cada venda
        try { const u = new URL(a.href); u.searchParams.set("src", versao); a.href = u.toString(); } catch {}
        fbq()?.("track", "InitiateCheckout", { content_name: "Desenho em Crochê", value: 59.9, currency: "BRL", versao });
      }
    };
    document.addEventListener("click", clique, true);
    return () => document.removeEventListener("click", clique, true);
  }, []);
  return null;
}
