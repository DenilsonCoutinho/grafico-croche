// Cria as tabelas no banco: as do login (Better Auth) e as do app.
// Roda sozinho antes de cada build (npm run build). Também dá para rodar: npm run db:migrate
import { readFileSync } from "node:fs";
import { getMigrations } from "better-auth/db/migration";
import { auth } from "../lib/auth";
import { pool } from "../lib/db";

async function main() {
  if (!process.env.DATABASE_URL) {
    console.log("DATABASE_URL não definido: pulando a criação das tabelas.");
    return;
  }
  const { runMigrations, toBeCreated, toBeAdded } = await getMigrations(auth.options);
  console.log("Login: tabelas novas:", toBeCreated.map((t) => t.table).join(", ") || "nenhuma",
    "| colunas novas:", toBeAdded.length);
  await runMigrations();
  await pool.query(readFileSync(new URL("../db/app.sql", import.meta.url), "utf8"));
  console.log("Tabelas do app prontas (acesso, grafico).");
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
