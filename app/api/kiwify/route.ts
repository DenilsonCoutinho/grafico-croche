import { createHmac, timingSafeEqual } from "node:crypto";
import { cancelarAcesso, liberarAcesso } from "@/lib/acesso";

// Webhook da Kiwify. Na Kiwify, cadastre a URL:
//   https://SEU-DOMINIO/api/kiwify
// e copie o "token" que a Kiwify mostra para a variável KIWIFY_TOKEN.
// A Kiwify manda ?signature=... (HMAC-SHA1 do corpo com o token). Também aceitamos ?token=... na URL.

function igual(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const APROVADO = new Set(["paid", "approved", "complete", "completed"]);
const CANCELADO = new Set(["refunded", "chargedback", "chargeback", "refused_after_approval"]);

export async function POST(req: Request) {
  const segredo = process.env.KIWIFY_TOKEN || "";
  const url = new URL(req.url);
  const corpo = await req.text();

  const assinatura = url.searchParams.get("signature");
  const token = url.searchParams.get("token");
  const ok =
    !!segredo &&
    ((assinatura && igual(createHmac("sha1", segredo).update(corpo).digest("hex"), assinatura)) ||
      (token && igual(token, segredo)));
  if (!ok) return Response.json({ erro: "assinatura inválida" }, { status: 401 });

  let d: Record<string, any>;
  try {
    d = JSON.parse(corpo);
  } catch {
    return Response.json({ erro: "corpo inválido" }, { status: 400 });
  }

  const cliente = d.Customer || d.customer || {};
  const email: string = cliente.email || d.email || "";
  const nome: string = cliente.full_name || cliente.first_name || cliente.name || "";
  const status = String(d.order_status || d.status || "").toLowerCase();
  const evento = String(d.webhook_event_type || "").toLowerCase();
  const pedido = String(d.order_id || d.order_ref || "");

  if (!email) return Response.json({ ok: true, ignorado: "sem e-mail" });

  if (CANCELADO.has(status) || evento === "order_refunded" || evento === "chargeback") {
    await cancelarAcesso(email);
    return Response.json({ ok: true, acao: "cancelado" });
  }
  if (APROVADO.has(status) || evento === "order_approved") {
    const r = await liberarAcesso(email, nome, pedido);
    return Response.json({ ok: true, acao: "liberado", conta_nova: r.nova });
  }
  return Response.json({ ok: true, ignorado: status || evento || "sem status" });
}
