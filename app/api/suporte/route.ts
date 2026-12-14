import { usuarioAtivo } from "@/lib/acesso";
import { enviarSuporte } from "@/lib/mail";

// Formulário "Ajuda" do app: só quem está logada e com a compra ativa pode mandar.
export async function POST(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "Entre na sua conta para mandar a mensagem." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const nome = String(b?.nome || "").trim().slice(0, 80);
  const email = String(b?.email || "").trim().slice(0, 120);
  const mensagem = String(b?.mensagem || "").trim().slice(0, 3000);
  if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || mensagem.length < 5)
    return Response.json({ erro: "Preencha nome, e-mail e mensagem." }, { status: 400 });
  try {
    await enviarSuporte(nome, email, mensagem, u.email);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("suporte", e);
    return Response.json({ erro: "Não foi possível enviar agora. Tente de novo em alguns minutos." }, { status: 500 });
  }
}
