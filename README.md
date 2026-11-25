# Foto em gráfico de crochê

Transforma uma foto em um gráfico de crochê (grade de pontos coloridos), pronto para tapeçaria, C2C ou pixel crochet. Tudo roda no navegador, sem servidor e sem IA.

## Como usar

Abra o `index.html` no navegador (ou publique na Vercel/GitHub Pages) e:

1. Escolha uma foto (ou arraste para a página).
2. Para um rosto nítido, **arraste na foto** em volta do rosto do animal.
3. Ajuste a largura em pontos, o número de cores e a limpeza de pontos soltos.
4. Corrija detalhes pintando no gráfico com as cores da legenda.
5. Copie a receita carreira por carreira.

Configuração recomendada para começar: 50 pontos, 5 cores, limpeza média, proporção 1 (C2C).

## Como funciona

- **Grade:** a foto é dividida em blocos; cada bloco vira um ponto.
- **Cores:** k-means no espaço de cor Lab reduz a imagem para poucas cores de linha.
- **Fundo liso:** as cores que dominam a borda da foto viram uma cor só.
- **Enquadramento automático:** recorta em volta do assunto separado do fundo.
- **Traços do rosto:** cada ponto guarda também a média dos seus pixels mais escuros; pontos bem mais escuros que a vizinhança (olhos, focinho) ganham uma cor própria e não são apagados pela limpeza.
- **Limpeza:** remove pontos isolados, que dão trabalho para crochetar.
- **Receita:** a carreira 1 é a de baixo e começa pela direita (←); nas pares, volta (→).

## Limitações conhecidas

- Em animais pretos, os olhos não se separam do pelo; pinte à mão.
- O enquadramento automático erra com vários animais ou fundo muito variado; marque a área na foto.
- Fotos HEIC do iPhone precisam ser convertidas para JPG.
- Ainda não exporta PDF.
