import { Rastreio } from "./rastreio";
const CHECKOUT = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#";

const EXEMPLOS = [
  { src: "/exemplos/foto-do-netinho.jpg", w: 720, h: 900, titulo: "Foto do netinho ou da netinha", texto: "Aquele sorriso do bebê virando tapete ou quadro, com os tons da pele, do cabelo e da roupa. Imagem ilustrativa." },
  { src: "/exemplos/cachorro-deitado.jpg", w: 676, h: 900, titulo: "Retrato do seu pet", texto: "Uma foto do cachorro vira quadro, com orelhas, focinho e patinhas." },
  { src: "/exemplos/cachorro-com-nome.jpg", w: 640, h: 853, titulo: "Pet com o nome", texto: "O retrato e o nome do bichinho embaixo, com um coração." },
  { src: "/exemplos/salsicha-na-sala.jpg", w: 600, h: 750, titulo: "Quadro para a sala", texto: "Tons de marrom e caramelo para um retrato com sombra e brilho no olhar." },
  { src: "/exemplos/gato-espreguicando.jpg", w: 720, h: 900, titulo: "Gato se espreguiçando", texto: "Desenho com contorno preto e vários tons de cinza." },
  { src: "/exemplos/coracao-em-chamas.jpg", w: 720, h: 900, titulo: "Quadro de parede", texto: "Um desenho com 4 cores, com borda e um palito para pendurar." },
  { src: "/exemplos/gato-na-lua.jpg", w: 632, h: 900, titulo: "Cena com fundo", texto: "Lua, galho e gatinho em silhueta: poucas cores, muito efeito." },
  { src: "/exemplos/personagem.jpg", w: 675, h: 900, titulo: "Muitos detalhes", texto: "Olhos, boca e contorno bem marcados. Peça de fã, só para mostrar o nível de detalhe." },
  { src: "/exemplos/casal-fio-vermelho.jpg", w: 675, h: 900, titulo: "Um desenho seu", texto: "Ilustração de pessoas com um fio vermelho atravessando a peça." },
];

const VEM = [
  ["Vídeo que ensina a usar", "Dentro do app tem um vídeo mostrando tudo do começo ao fim, e um passo a passo na tela."],
  ["Qualquer foto ou desenho", "Envie a imagem e escolha quantas cores quer. O app simplifica e deixa o desenho nítido."],
  ["Tamanho em centímetros", "Diga a largura da peça e a agulha (2 a 4 mm). O app calcula os pontos e as carreiras."],
  ["Receita carreira por carreira", "Quantos pontos de cada cor, em ordem, e você marca cada carreira terminada."],
  ["Galeria de gráficos prontos", "Desenhos prontos para começar: corações, bichinhos, natureza, e o alfabeto e os números."],
  ["Salva e imprime", "Seus gráficos ficam guardados na sua conta e saem em PDF para imprimir."],
  ["No celular ou no computador", "Entre com seu e-mail e senha de onde estiver."],
];

const PERGUNTAS = [
  ["Funciona com qualquer foto?", "Sim. Fotos com o bicho ou a pessoa bem de frente e fundo simples ficam melhores. Desenhos e logos ficam muito nítidos."],
  ["Preciso saber muito de crochê?", "Saber fazer ponto baixo já basta. A receita diz quantos pontos de cada cor fazer em cada carreira."],
  ["Como recebo o acesso?", "Logo depois da compra chega um e-mail para você criar sua senha. Depois é só entrar no site."],
  ["É mensalidade?", "Não. É um pagamento único de R$ 29,90 e você usa quanto quiser."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia para pedir o dinheiro de volta."],
];

export default function Inicio() {
  return (
    <main className="inicio">
      <Rastreio />
      <header className="topo">
        <div className="wrap">
          <h1>Sua foto vira gráfico de crochê</h1>
          <p>Escolha uma foto ou um desenho, diga o tamanho da peça em centímetros e a agulha. O app monta o gráfico e a receita carreira por carreira.</p>
          <div className="acoes">
            <a className="botao forte" href={CHECKOUT}>Quero o meu <span aria-hidden="true">→</span></a>
            <a className="botao contorno" href="/entrar">Já comprei: entrar</a>
          </div>
          <p className="preco">R$ 29,90 · pagamento único · gráficos ilimitados</p>
        </div>
      </header>

      <section className="ilimitado" aria-label="Gráficos ilimitados">
        <div className="wrap">
          <span className="inf" aria-hidden="true">∞</span>
          <div>
            <h2>Gráficos ilimitados</h2>
            <p>Faça quantos gráficos quiser, de quantas fotos quiser: do netinho, da família, do bichinho, das encomendas das clientes. Pagou uma vez, é seu. <b>Sem mensalidade e sem limite.</b></p>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="wrap">
          <h2>O que dá para fazer</h2>
          <p className="sub">Peças em tapeçaria de crochê feitas a partir de um gráfico. Cada quadradinho do gráfico vira um ponto.</p>
          <div className="exemplos">
            {EXEMPLOS.map((e) => (
              <figure key={e.src} className="exemplo">
                <img src={e.src} width={e.w} height={e.h} alt={`${e.titulo}: ${e.texto}`} loading="lazy" />
                <figcaption><b>{e.titulo}</b>{e.texto}</figcaption>
              </figure>
            ))}
          </div>
          <p className="arraste" aria-hidden="true">Arraste para o lado para ver mais →</p>
          <div className="presente">
            <b>Um presente que ninguém mais tem</b>
            <span>A foto do netinho numa manta, os avós num quadro, o casal no dia do casamento. Feito pelas suas mãos.</span>
          </div>
        </div>
      </section>

      <section className="secao suave">
        <div className="wrap">
          <h2>Como funciona</h2>
          <div className="passos">
            <div className="passo"><b>1. Escolha a foto</b>Foto do netinho, da família, do seu pet ou um desenho.</div>
            <div className="passo"><b>2. Diga o tamanho</b>Largura em cm e a agulha. O app calcula os pontos para linha de amigurumi.</div>
            <div className="passo"><b>3. Crochete</b>Siga a receita, marque as carreiras feitas e baixe o PDF para imprimir.</div>
          </div>
        </div>
      </section>

      <section className="secao ensina">
        <div className="wrap ensina-grade">
          <div className="ensina-txt">
            <h2>Tem vídeo ensinando, dentro do app</h2>
            <p>Assim que você entra, já encontra um vídeo mostrando do começo ao fim como transformar a imagem em gráfico. Assista no seu ritmo, pause, volte, veja quantas vezes quiser.</p>
            <p>E se preferir, o app também mostra o passo a passo na própria tela, apontando cada botão.</p>
          </div>
          <figure className="ensina-app" aria-label="Como o vídeo aparece dentro do app">
            <div className="ensina-cartao" aria-hidden="true">
              <div className="ensina-capa">
                <img src="https://i.ytimg.com/vi/3ThsvEYA4ig/hqdefault.jpg" alt="" loading="lazy" />
                <span className="ensina-play"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
              </div>
              <b>Aprenda a usar em poucos minutos</b>
              <span className="ensina-bt">Assistir ao vídeo</span>
            </div>
            <figcaption>Assim aparece para você depois da compra</figcaption>
          </figure>
        </div>
      </section>

      <section className="secao">
        <div className="wrap">
          <h2>O que vem no app</h2>
          <div className="vem">
            {VEM.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}
          </div>
        </div>
      </section>

      <section className="secao suave">
        <div className="wrap chamada">
          <h2>Comece hoje</h2>
          <p className="valor"><strong>R$ 29,90</strong> pagamento único</p>
          <p>Sem mensalidade. Gráficos ilimitados. 7 dias de garantia.</p>
          <a className="botao grande" href={CHECKOUT}>Quero o meu por R$ 29,90 <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="secao">
        <div className="wrap">
          <h2>Perguntas</h2>
          <div className="perguntas">
            {PERGUNTAS.map(([p, r]) => (
              <details key={p}><summary>{p}</summary><p>{r}</p></details>
            ))}
          </div>
        </div>
      </section>

      <footer className="rodape"><div className="wrap">Desenho em Crochê · <a href="/entrar">Entrar</a></div></footer>
    </main>
  );
}
