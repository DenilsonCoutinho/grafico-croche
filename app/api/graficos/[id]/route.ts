import { pool } from "@/lib/db";
import { usuarioAtivo } from "@/lib/acesso";

type Ctx = { params: Promise<{ id: string }> };
const uuid = /^[0-9a-f-]{36}$/i;

export async function GET(req: Request, { params }: Ctx) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  const { id } = await params;
  if (!uuid.test(id)) return Response.json({ erro: "não encontrado" }, { status: 404 });
  const { rows } = await pool.query(`select id, nome, dados from grafico where id = $1 and user_id = $2`, [id, u.id]);
  if (!rows[0]) return Response.json({ erro: "não encontrado" }, { status: 404 });
  return Response.json(rows[0]);
}

export async function PUT(req: Request, { params }: Ctx) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  const { id } = await params;
  if (!uuid.test(id)) return Response.json({ erro: "não encontrado" }, { status: 404 });
  const b = await req.json().catch(() => null);
  if (!b) return Response.json({ erro: "dados faltando" }, { status: 400 });
  const corpo = b.dados ? JSON.stringify(b.dados) : null;
  if (corpo && corpo.length > 2_000_000) return Response.json({ erro: "gráfico grande demais" }, { status: 413 });
  const { rowCount } = await pool.query(
    `update grafico set nome = coalesce($3, nome), dados = coalesce($4::jsonb, dados),
       miniatura = coalesce($5, miniatura), atualizado_em = now()
     where id = $1 and user_id = $2`,
    [id, u.id, b.nome ? String(b.nome).slice(0, 80) : null, corpo, typeof b.miniatura === "string" ? b.miniatura.slice(0, 200_000) : null],
  );
  if (!rowCount) return Response.json({ erro: "não encontrado" }, { status: 404 });
  return Response.json({ ok: true });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.json({ erro: "faça login" }, { status: 401 });
  const { id } = await params;
  if (!uuid.test(id)) return Response.json({ erro: "não encontrado" }, { status: 404 });
  await pool.query(`delete from grafico where id = $1 and user_id = $2`, [id, u.id]);
  return Response.json({ ok: true });
}
