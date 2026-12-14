"use client";
import { useEffect } from "react";

type Fbq = (...args: unknown[]) => void;

// Eventos do Pixel da Meta na página de vendas
export function Rastreio() {
  useEffect(() => {
    const fbq = () => (window as unknown as { fbq?: Fbq }).fbq;
    fbq()?.("track", "ViewContent", { content_name: "Desenho em Crochê", value: 49.9, currency: "BRL" });
    const clique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (a && a.href.includes("pay.kiwify.com.br"))
        fbq()?.("track", "InitiateCheckout", { content_name: "Desenho em Crochê", value: 49.9, currency: "BRL" });
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);
  return null;
}
