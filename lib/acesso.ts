import { randomBytes } from "node:crypto";
import { auth } from "./auth";
import { pool } from "./db";

const APP_URL = (process.env.BETTER_AUTH_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")).replace(/\/$/, "");

/** Compra aprovada: libera o e-mail, cria a conta (se não existir) e manda o e-mail para criar a senha. */
export async function liberarAcesso(emailBruto: string, nome: string, pedido: string) {
  const email = emailBruto.trim().toLowerCase();
  await pool.query(
    `insert into acesso (email, nome, status, pedido) values ($1, $2, 'ativo', $3)
     on conflict (email) do update set status = 'ativo', nome = coalesce(excluded.nome, acesso.nome),
       pedido = excluded.pedido, atualizado_em = now()`,
    [email, nome || null, pedido || null],
  );

  const ctx = await auth.$context;
  let user = await ctx.internalAdapter.findUserByEmail(email).then((r) => r?.user ?? null);
  const nova = !user;
  if (!user) {
    user = await ctx.internalAdapter.createUser({ email, name: nome || email.split("@")[0], emailVerified: true }, { method: "admin" });
    // senha aleatória só para a conta existir; a pessoa cria a dela pelo link do e-mail
    await ctx.internalAdapter.linkAccount({
      userId: user.id,
      providerId: "credential",
      accountId: user.id,
      password: await ctx.password.hash(randomBytes(24).toString("hex")),
    });
  }
  if (nova) {
    await auth.api.requestPasswordReset({ body: { email, redirectTo: `${APP_URL}/criar-senha?novo=1&email=${encodeURIComponent(email)}` } });
  }
  return { email, nova };
}

/** Reembolso ou chargeback: corta o acesso e derruba as sessões abertas. */
export async function cancelarAcesso(emailBruto: string) {
  const email = emailBruto.trim().toLowerCase();
  await pool.query(`update acesso set status = 'cancelado', atualizado_em = now() where email = $1`, [email]);
  await pool.query(`delete from session where "userId" in (select id from "user" where lower(email) = $1)`, [email]);
}

/** Usuária logada e com acesso ativo (ou null). */
export async function usuarioAtivo(headers: Headers) {
  const s = await auth.api.getSession({ headers });
  if (!s) return null;
  const { rows } = await pool.query(`select status from acesso where email = $1`, [s.user.email.toLowerCase()]);
  if (rows[0]?.status !== "ativo") return null;
  return s.user;
}
