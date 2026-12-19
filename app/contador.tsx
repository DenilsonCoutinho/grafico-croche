"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { MINUTOS, PRECO_LANCAMENTO, PRECO_CHEIO, PARCELA_LANCAMENTO, PARCELA_CHEIO, CHECKOUT_LANCAMENTO, CHECKOUT_CHEIO, DESCONTO } from "@/lib/oferta";

// Trocar a versão faz o relógio recomeçar para todo mundo (v3 = 7 minutos e R$ 49,90, 09/12/2026).
const CHAVE = "dc-oferta-inicio-v3";
const COOKIE = "dc_oferta3";
const DURACAO = MINUTOS * 60 * 1000;

// Momento em que a pessoa entrou pela primeira vez (guardado no navegador e num cookie).
function inicio(): number {
  let v = 0;
  try { v = Number(localStorage.getItem(CHAVE)) || 0; } catch {}
  if (!v) { const m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=(\\d+)")); if (m) v = Number(m[1]); }
  if (!v || v > Date.now()) {
    v = Date.now();
    try { localStorage.setItem(CHAVE, String(v)); } catch {}
    document.cookie = `${COOKIE}=${v}; max-age=31536000; path=/; samesite=lax`;
  }
  return v;
}

let fim = 0;
let agora = 0;
const ouvintes = new Set<() => void>();
let relogio: ReturnType<typeof setInterval> | null = null;
function assinar(cb: () => void) {
  if (!fim) fim = inicio() + DURACAO;
  agora = Date.now();
  ouvintes.add(cb);
  if (!relogio) relogio = setInterval(() => { agora = Date.now(); ouvintes.forEach((f) => f()); }, 1000);
  return () => { ouvintes.delete(cb); if (!ouvintes.size && relogio) { clearInterval(relogio); relogio = null; } };
}
// Segundos que faltam; -1 antes de o navegador carregar (servidor mostra o preço de lançamento).
function useRestante(): number {
  return useSyncExternalStore(assinar, () => (fim ? Math.max(0, Math.ceil((fim - agora) / 1000)) : -1), () => -1);
}
export function useOferta() {
  const r = useRestante();
  const ativa = r !== 0;
  return { restante: r, ativa, preco: ativa ? PRECO_LANCAMENTO : PRECO_CHEIO, parcela: ativa ? PARCELA_LANCAMENTO : PARCELA_CHEIO, checkout: ativa ? CHECKOUT_LANCAMENTO : CHECKOUT_CHEIO };
}

export function Preco() { return <>{useOferta().preco}</>; }
export function Parcela() { return <>{useOferta().parcela}</>; }

// "onde" diz em que parte da página está o botão (dá para separar no Clarity e a barra fixa usa para se esconder).
export function LinkCompra({ className, children, onde }: { className?: string; children: ReactNode; onde?: string }) {
  const o = useOferta();
  return <a id={onde && `comprar-${onde}`} data-onde={onde} className={className} href={o.checkout}>{children}</a>;
}

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function Contador({ onde }: { onde: "topo" | "final" | "faixa" }) {
  const o = useOferta();
  const s = o.restante < 0 ? MINUTOS * 60 : o.restante;
  if (onde === "faixa") {
    return o.ativa ? (
      <a className={`faixa-preco${s <= 60 ? " urgente" : ""}`} href={o.checkout}>
        <span className="so-pc">Essa oferta de <strong>{PRECO_LANCAMENTO}, pagamento único,</strong> expira em</span>
        <span className="so-cel">Essa oferta de <strong>{PRECO_LANCAMENTO}</strong> expira em</span>
        <b role="timer">{mmss(s)}</b>
        <span className="faixa-depois so-pc">Depois, o app passa a custar {PRECO_CHEIO}.</span>
      </a>
    ) : (
      <div className="faixa-preco fim"><span>Essa oferta expirou. Agora o app custa {PRECO_CHEIO}.</span></div>
    );
  }
  if (!o.ativa) return null;
  const resta = Math.max(0, Math.min(100, (s / (MINUTOS * 60)) * 100));
  return (
    <div className={`alarme alarme-${onde}${s <= 60 ? " urgente" : ""}`}>
      <p className="alarme-topo"><i aria-hidden="true" />Atenção: seu desconto de {DESCONTO}% está acabando</p>
      <div className="alarme-corpo">
        <p className="alarme-relogio" role="timer" aria-label={`Faltam ${Math.floor(s / 60)} minutos e ${s % 60} segundos`}>{mmss(s)}</p>
        <div className="alarme-barra" aria-hidden="true"><span style={{ width: `${resta}%` }} /></div>
        <p className="alarme-preco">De <s>{PRECO_CHEIO}</s> por</p>
        <p className="alarme-parcela">{PARCELA_LANCAMENTO}</p>
        <p className="alarme-unico">ou {PRECO_LANCAMENTO} à vista · pagamento único, sem mensalidade</p>
        <p className="alarme-nota">Quando o relógio zerar, o app passa a custar {PRECO_CHEIO} para quem comprar depois.</p>
      </div>
    </div>
  );
}
