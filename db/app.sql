-- Tabelas do app (as tabelas de login são criadas pelo Better Auth no script de migração)

-- Quem comprou na Kiwify. O login só funciona com status 'ativo'.
create table if not exists acesso (
  email        text primary key,
  nome         text,
  status       text not null default 'ativo',   -- 'ativo' ou 'cancelado' (reembolso/chargeback)
  pedido       text,
  criado_em    timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- Gráficos salvos por cada pessoa
create table if not exists grafico (
  id            uuid primary key default gen_random_uuid(),
  user_id       text not null,
  nome          text not null,
  dados         jsonb not null,      -- colunas, carreiras, cores, grade e carreiras feitas
  miniatura     text,                -- imagem pequena (data URL) para a lista
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index if not exists grafico_user_idx on grafico (user_id, atualizado_em desc);
