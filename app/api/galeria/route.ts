import { usuarioAtivo } from "@/lib/acesso";
import galeria from "@/lib/galeria.json";

// Gráficos prontos (só para quem comprou). Gerados por scripts/galeria/gerar.mjs
export async function GET(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  return Response.json(galeria, { headers: { "cache-control": "private, max-age=3600" } });
}
