import { createHash } from "node:crypto";
import { betterAuth } from "better-auth";
import { pool } from "./db";
import { enviarCriarSenha } from "./mail";

export const auth = betterAuth({
  database: pool,
  baseURL: process.env.BETTER_AUTH_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined),
  // se BETTER_AUTH_SECRET não estiver definido, usa um segredo derivado do endereço do banco (que já é secreto)
  secret:
    process.env.BETTER_AUTH_SECRET ||
    createHash("sha256").update(`better-auth:${process.env.DATABASE_URL || ""}`).digest("hex"),
  emailAndPassword: {
    enabled: true,
    // ninguém cria conta sozinho: a conta nasce quando a compra é aprovada na Kiwify
    disableSignUp: true,
    minPasswordLength: 6,
    resetPasswordTokenExpiresIn: 60 * 60 * 24 * 3, // 3 dias, para dar tempo de ver o e-mail
    sendResetPassword: async ({ user, url }) => {
      // o link de boas-vindas leva "novo=1" no endereço de volta
      const primeiraVez = decodeURIComponent(url).includes("novo=1");
      await enviarCriarSenha(user.email, url, primeiraVez);
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 60, // fica logada por 60 dias
    updateAge: 60 * 60 * 24,
  },
  databaseHooks: {
    session: {
      create: {
        // só entra quem tem a compra ativa (reembolso corta o acesso)
        before: async (session) => {
          const { rows } = await pool.query(
            `select a.status from "user" u join acesso a on a.email = lower(u.email) where u.id = $1`,
            [session.userId],
          );
          if (rows[0]?.status !== "ativo") return false;
          return { data: session };
        },
      },
    },
  },
});
