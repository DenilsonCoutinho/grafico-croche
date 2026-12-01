# Foto em gráfico de crochê

Transforma uma foto em um gráfico de crochê (grade de pontos coloridos), pronto para crochetar. Tudo roda no navegador, sem servidor e sem IA.

## Como usar

Abra o `index.html` no navegador (ou publique na Vercel/GitHub Pages) e:

1. Escolha uma foto (ou arraste para a página).
2. Para focar numa parte (um rosto, um objeto, um logo), **arraste na foto** em volta dela.
3. Diga a **largura ou a altura da peça pronta** em cm (a outra medida segue o formato da foto). O app calcula quantos pontos e carreiras o gráfico precisa, para linha de amigurumi, conforme a agulha escolhida (2 a 4 mm; 3,5 mm já vem marcada).
4. Ajuste o número de cores e a limpeza de pontos soltos.
5. Corrija detalhes pintando no gráfico com as cores da legenda.
6. Copie a receita carreira por carreira.
7. Enquanto crocheta, **marque cada carreira que terminar**: ela fica riscada na lista e apagada no gráfico, a próxima aparece destacada e o progresso fica salvo no navegador.

Funciona com qualquer foto: pessoas, animais, objetos, logos, desenhos. Configuração recomendada para começar: 5 cores e limpeza média.

## Coração reconhecido

Quando a imagem é um coração simples, de uma cor só sobre o fundo, o app reconhece a forma e usa um coração desenhado ponto a ponto, com as cores da imagem. Funciona a partir de 5 pontos de largura, e a grade fica quadrada (o fundo é completado em cima e embaixo): 10 pontos de largura dão 10 × 10 = 100 pontos. Ao subir a imagem de um coração, o gráfico já começa em 9 × 9 com 1 ponto de fundo, e os atalhos "9, 10, 13 e 15 pontos" trocam o tamanho com um toque. Em 7 pontos: morrinhos de 2 com vão de 1, 2 carreiras cheias e depois a ponta. Em 13 pontos ele fica: morrinhos de 3 pontos com vão de 3, segunda carreira com vão de 1, 4 carreiras cheias, 2 carreiras com 1 ponto a menos de cada lado e depois a ponta, diminuindo 1 ponto de cada lado por carreira.

## Como funciona

- **Grade:** a foto é dividida em blocos; cada bloco vira um ponto.
- **Cores:** k-means no espaço de cor Lab reduz a imagem para poucas cores de linha.
- **Fundo liso:** quando o app enquadra a foto sozinho, as cores que dominam a borda viram uma cor só.
- **Enquadramento automático:** recorta em volta do assunto separado do fundo.
- **Tamanho:** largura em pontos = largura em cm ÷ 10 × pontos em 10 cm; carreiras = altura em cm ÷ 10 × carreiras em 10 cm. Essa medida também define o formato de cada quadradinho no gráfico.
- **Detalhes escuros:** cada ponto guarda também a média dos seus pixels mais escuros; pontos bem mais escuros que a vizinhança (olhos, contornos, letras) ganham uma cor própria e não são apagados pela limpeza.
- **Desenhos ficam nítidos:** o app detecta quando a imagem é um desenho (cores chapadas e contorno). Nesse caso, cada ponto pega a cor que mais aparece nele, e não a média, com prioridade para o contorno e os olhos. Ele também conta sozinho quantas cores o desenho tem. Em desenhos, o app também corta bem justo (sem sobra de fundo) e, quando o desenho é simétrico, deixa os dois lados iguais ponto a ponto. Detalhes que existem de um lado só continuam só daquele lado. A opção **Fundo em volta** (0 a 3 pontos) deixa uma margem de fundo ao redor do desenho, sem precisar marcar a área na foto. Mudar o fundo não mexe no desenho: só tira ou põe pontos ao redor (1 de cada lado). Isso deixa nítidas até peças pequenas, como um coração de 5 cm (10 pontos com agulha de 3,5 mm).
- **Limpeza:** remove pontos isolados, que dão trabalho para crochetar.
- **Receita:** a carreira 1 é a de baixo e começa pela direita (←); nas pares, volta (→).

## Limitações conhecidas

- O tamanho usa uma estimativa de pontos × carreiras em 10 cm para linha de amigurumi em ponto baixo, por agulha: 2 mm 26 × 28, 2,5 mm 23 × 25, 3 mm 21 × 23, 3,5 mm 19 × 21, 4 mm 17 × 19. É aproximado; cada mão crocheta de um jeito.

- Detalhes escuros sobre áreas escuras (olhos num animal preto, por exemplo) não se separam; pinte à mão.
- O enquadramento automático erra com vários assuntos ou fundo muito variado; marque a área na foto.
- Fotos HEIC do iPhone precisam ser convertidas para JPG.
- Ainda não exporta PDF.
