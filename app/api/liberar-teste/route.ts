import { connection } from "next/server";
import { liberarAcesso } from "@/lib/acesso";

/**
 * Libera acesso de teste para os e-mails da variável ACESSO_TESTE (separados por vírgula).
 * Sem a variável, a rota não existe. Só manda o e-mail "crie sua senha" na primeira vez.
 */
export async function GET() {
  await connection();
  const lista = (process.env.ACESSO_TESTE || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes("@"));
  if (!lista.length) return new Response("Not found", { status: 404 });

  const resultado = [];
  for (const email of lista) {
    try {
      const r = await liberarAcesso(email, "", "teste");
      resultado.push({ email, liberado: true, emailEnviado: r.nova });
    } catch (e) {
      resultado.push({ email, liberado: false, erro: String(e) });
    }
  }
  return Response.json(resultado);
}
