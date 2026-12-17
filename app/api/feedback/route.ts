import { usuarioAtivo } from "@/lib/acesso";
import { enviarFeedback } from "@/lib/mail";

// "O que você está achando do app?": nota de 1 a 5 e um comentário opcional.
export async function POST(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "Entre na sua conta para mandar sua opinião." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const nota = Number(b?.nota);
  const comentario = String(b?.comentario || "").trim().slice(0, 2000);
  if (!Number.isInteger(nota) || nota < 1 || nota > 5)
    return Response.json({ erro: "Escolha de 1 a 5 estrelas." }, { status: 400 });
  try {
    await enviarFeedback(nota, comentario, u.name || "", u.email);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("feedback", e);
    return Response.json({ erro: "Não foi possível enviar agora. Tente de novo mais tarde." }, { status: 500 });
  }
}
