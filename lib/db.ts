import { Pool } from "pg";

// Uma conexão só para o app inteiro (evita abrir várias no modo de desenvolvimento)
const g = globalThis as unknown as { __pool?: Pool };

export const pool =
  g.__pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });

if (process.env.NODE_ENV !== "production") g.__pool = pool;
