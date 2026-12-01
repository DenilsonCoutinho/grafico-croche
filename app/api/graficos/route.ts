import { pool } from "@/lib/db";
import { usuarioAtivo } from "@/lib/acesso";

// Lista e cria gráficos da usuária logada
export async function GET(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  const { rows } = await pool.query(
    `select id, nome, miniatura, atualizado_em from grafico where user_id = $1 order by atualizado_em desc limit 200`,
    [u.id],
  );
  return Response.json(rows);
}

export async function POST(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  const b = await req.json().catch(() => null);
  if (!b || !b.dados) return Response.json({ erro: "dados faltando" }, { status: 400 });
  const corpo = JSON.stringify(b.dados);
  if (corpo.length > 2_000_000) return Response.json({ erro: "gráfico grande demais" }, { status: 413 });
  const { rows } = await pool.query(
    `insert into grafico (user_id, nome, dados, miniatura) values ($1, $2, $3, $4) returning id`,
    [u.id, String(b.nome || "Meu gráfico").slice(0, 80), corpo, typeof b.miniatura === "string" ? b.miniatura.slice(0, 200_000) : null],
  );
  return Response.json({ id: rows[0].id });
}
