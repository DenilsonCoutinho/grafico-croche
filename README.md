# Gráfico de Crochê

App web que transforma qualquer foto ou desenho num gráfico de crochê pronto para fazer, com a receita carreira por carreira. Vendido pela Kiwify: quem compra recebe um e-mail para criar a senha e entrar.

## Como o app está organizado

- **Next.js** (pasta `app/`): página inicial, entrar, criar senha, esqueci a senha e as rotas da API.
- **Login:** Better Auth, só com e-mail e senha. Ninguém cria conta sozinho: a conta nasce quando a compra é aprovada na Kiwify.
- **Banco:** Postgres no Neon (`lib/db.ts`). As tabelas do login são do Better Auth; as do app (`acesso` e `grafico`) estão em `db/app.sql`.
- **E-mails:** Resend (`lib/mail.ts`). Sem a chave configurada, o link aparece só no terminal (útil para testar).
- **Ferramenta:** `ferramenta/ferramenta.html`. Ela só abre em `/painel`, para quem está logada e com a compra ativa.
- **Gráficos salvos:** `/api/graficos` guarda os gráficos e o progresso das carreiras na conta.
- **PDF:** botão "Baixar PDF" na ferramenta (jsPDF em `public/vendor`), com o gráfico numerado, a legenda e a receita.

### Fluxo da compra

1. A pessoa compra na Kiwify.
2. A Kiwify chama `POST /api/kiwify`. O app confere a assinatura com o `KIWIFY_TOKEN`, libera o e-mail na tabela `acesso`, cria a conta e manda o e-mail **"Crie sua senha"** (o link vale 3 dias).
3. A pessoa cria a senha em `/criar-senha` e entra em `/entrar`.
4. Reembolso ou chargeback: o acesso é cortado e as sessões abertas caem. Se comprar de novo, volta a funcionar com a mesma conta.

## Como configurar (uma vez)

1. **Neon:** crie um banco e copie a *connection string*.
2. **Resend:** crie a chave da API e verifique o seu domínio (para enviar de um endereço como `contato@seudominio.com.br`).
3. **Variáveis:** copie `.env.example` para `.env` e preencha. Na Vercel, coloque as mesmas variáveis em *Settings → Environment Variables*.
4. **Tabelas:** são criadas sozinhas antes de cada build (`npm run build` roda `scripts/migrate.ts`). Também dá para rodar `npm run db:migrate`.
5. **Vercel:** em *Settings → General*, deixe o *Framework Preset* como **Next.js**.
6. **Kiwify:** no produto, em *Webhooks*, cadastre `https://SEU-DOMINIO/api/kiwify` com os eventos de compra aprovada, reembolso e chargeback, e copie o token para `KIWIFY_TOKEN`.

Para rodar no computador: `npm run dev` e abra `http://localhost:3000`.

## A ferramenta

### Coração reconhecido

Quando a imagem é um coração simples, de uma cor só sobre o fundo, o app reconhece a forma e usa um coração desenhado ponto a ponto, com as cores da imagem. Funciona a partir de 5 pontos de largura, e a grade fica quadrada (o fundo é completado em cima e embaixo): 10 pontos de largura dão 10 × 10 = 100 pontos. Ao subir a imagem de um coração, o gráfico já começa em 9 × 9 com 1 ponto de fundo, e os atalhos "9, 10, 13 e 15 pontos" trocam o tamanho com um toque. Em 7 pontos: morrinhos de 2 com vão de 1, 2 carreiras cheias e depois a ponta. Em 13 pontos ele fica: morrinhos de 3 pontos com vão de 3, segunda carreira com vão de 1, 4 carreiras cheias, 2 carreiras com 1 ponto a menos de cada lado e depois a ponta, diminuindo 1 ponto de cada lado por carreira.

### Como funciona

- **Grade:** a foto é dividida em blocos; cada bloco vira um ponto.
- **Cores:** k-means no espaço de cor Lab reduz a imagem para poucas cores de linha.
- **Fundo liso:** quando o app enquadra a foto sozinho, as cores que dominam a borda viram uma cor só.
- **Enquadramento automático:** recorta em volta do assunto separado do fundo.
- **Tamanho:** largura em pontos = largura em cm ÷ 10 × pontos em 10 cm; carreiras = altura em cm ÷ 10 × carreiras em 10 cm. Essa medida também define o formato de cada quadradinho no gráfico.
- **Detalhes escuros:** cada ponto guarda também a média dos seus pixels mais escuros; pontos bem mais escuros que a vizinhança (olhos, contornos, letras) ganham uma cor própria e não são apagados pela limpeza.
- **Desenhos ficam nítidos:** o app detecta quando a imagem é um desenho (cores chapadas e contorno). Nesse caso, cada ponto pega a cor que mais aparece nele, e não a média, com prioridade para o contorno e os olhos. Ele também conta sozinho quantas cores o desenho tem. Em desenhos, o app também corta bem justo (sem sobra de fundo) e, quando o desenho é simétrico, deixa os dois lados iguais ponto a ponto. Detalhes que existem de um lado só continuam só daquele lado. A opção **Fundo em volta** (0 a 3 pontos) deixa uma margem de fundo ao redor do desenho, sem precisar marcar a área na foto. Mudar o fundo não mexe no desenho: só tira ou põe pontos ao redor (1 de cada lado). Isso deixa nítidas até peças pequenas, como um coração de 5 cm (10 pontos com agulha de 3,5 mm).
- **Limpeza:** remove pontos isolados, que dão trabalho para crochetar.
- **Receita:** a carreira 1 é a de baixo e começa pela direita (←); nas pares, volta (→).

### Limitações conhecidas

- O tamanho usa uma estimativa de pontos × carreiras em 10 cm para linha de amigurumi em ponto baixo, por agulha: 2 mm 26 × 28, 2,5 mm 23 × 25, 3 mm 21 × 23, 3,5 mm 19 × 21, 4 mm 17 × 19. É aproximado; cada mão crocheta de um jeito.

- Detalhes escuros sobre áreas escuras (olhos num animal preto, por exemplo) não se separam; pinte à mão.
- O enquadramento automático erra com vários assuntos ou fundo muito variado; marque a área na foto.
- Fotos HEIC do iPhone precisam ser convertidas para JPG.
