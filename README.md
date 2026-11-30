# Foto em gráfico de crochê

Transforma uma foto em um gráfico de crochê (grade de pontos coloridos), pronto para crochetar. Tudo roda no navegador, sem servidor e sem IA.

## Como usar

Abra o `index.html` no navegador (ou publique na Vercel/GitHub Pages) e:

1. Escolha uma foto (ou arraste para a página).
2. Para focar numa parte (um rosto, um objeto, um logo), **arraste na foto** em volta dela.
3. Diga a **largura da peça pronta** em cm e **que linha vai usar** (amigurumi, fina, média, grossa ou bem grossa). O app calcula quantos pontos e carreiras o gráfico precisa. Quem quiser o tamanho exato pode escolher "Eu medi a minha" e informar quantos pontos e carreiras cabem em 10 cm num quadradinho de teste.
4. Ajuste o número de cores e a limpeza de pontos soltos.
5. Corrija detalhes pintando no gráfico com as cores da legenda.
6. Copie a receita carreira por carreira.
7. Enquanto crocheta, **marque cada carreira que terminar**: ela fica riscada na lista e apagada no gráfico, a próxima aparece destacada e o progresso fica salvo no navegador.

Funciona com qualquer foto: pessoas, animais, objetos, logos, desenhos. Configuração recomendada para começar: 5 cores e limpeza média.

## Como funciona

- **Grade:** a foto é dividida em blocos; cada bloco vira um ponto.
- **Cores:** k-means no espaço de cor Lab reduz a imagem para poucas cores de linha.
- **Fundo liso:** quando o app enquadra a foto sozinho, as cores que dominam a borda viram uma cor só.
- **Enquadramento automático:** recorta em volta do assunto separado do fundo.
- **Tamanho:** largura em pontos = largura em cm ÷ 10 × pontos em 10 cm; carreiras = altura em cm ÷ 10 × carreiras em 10 cm. Essa medida também define o formato de cada quadradinho no gráfico.
- **Detalhes escuros:** cada ponto guarda também a média dos seus pixels mais escuros; pontos bem mais escuros que a vizinhança (olhos, contornos, letras) ganham uma cor própria e não são apagados pela limpeza.
- **Limpeza:** remove pontos isolados, que dão trabalho para crochetar.
- **Receita:** a carreira 1 é a de baixo e começa pela direita (←); nas pares, volta (→).

## Limitações conhecidas

- As medidas das linhas prontas (amigurumi 22 × 24, fina 26 × 28, média 18 × 20, grossa 13 × 14, bem grossa 8 × 8 pontos × carreiras em 10 cm, em ponto baixo) são aproximadas; cada mão crocheta de um jeito.

- Detalhes escuros sobre áreas escuras (olhos num animal preto, por exemplo) não se separam; pinte à mão.
- O enquadramento automático erra com vários assuntos ou fundo muito variado; marque a área na foto.
- Fotos HEIC do iPhone precisam ser convertidas para JPG.
- Ainda não exporta PDF.
