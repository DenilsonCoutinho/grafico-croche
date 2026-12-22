import { Rastreio } from "./rastreio";
import { Contador, LinkCompra, Parcela, Preco } from "./contador";
import { Ampliar } from "./ampliar";
import { Prova } from "./prova";
import { VideoComo } from "./video-como";
import { BarraCompra } from "./barra-compra";
const CHECKOUT = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#";

const EXEMPLOS = [
  { src: "/exemplos/gato-feito-com-o-app.jpg", w: 720, h: 900, titulo: "Feito com o app", texto: "Esse gato saiu do gráfico do Desenho em Crochê: 145 pontos de largura e 5 cores de linha." },
  { src: "/exemplos/cachorro-feito-com-o-app.jpg", w: 676, h: 900, titulo: "O pet correndo no parque", texto: "A foto do cachorrinho virou tapete, com o verde do fundo e a linguinha de fora. Feito com o app." },
  { src: "/exemplos/foto-do-netinho.jpg", w: 720, h: 900, titulo: "Foto do netinho ou da netinha", texto: "Aquele sorriso do bebê virando tapete ou quadro, com os tons da pele, do cabelo e da roupa. Imagem ilustrativa." },
  { src: "/quiz/irmaos.webp", w: 640, h: 580, titulo: "Irmãos numa manta", texto: "A foto das crianças juntinhas vira manta, com os tons do cabelo e da roupa. Imagem ilustrativa." },
  { src: "/quiz/casal.webp", w: 640, h: 853, titulo: "O casal", texto: "Uma foto do casal em preto, branco e cinza: poucas cores e muito parecido. Imagem ilustrativa." },
  { src: "/quiz/criancas.webp", w: 640, h: 853, titulo: "Retrato de família", texto: "Uma foto de família vira tapeçaria de parede, com 4 tons de cinza. Imagem ilustrativa." },
  { src: "/quiz/duas.webp", w: 640, h: 454, titulo: "Duas amigas", texto: "Duas pessoas numa peça só, em creme, cinza e preto. Imagem ilustrativa." },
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
  ["Qualquer foto ou desenho", "Envie a imagem e escolha quantas cores quer. O app simplifica e deixa o desenho nítido."],
  ["Tamanho em centímetros", "Diga a largura da peça e a agulha (2 a 4 mm). O app calcula os pontos e as carreiras."],
  ["Receita carreira por carreira", "Quantos pontos de cada cor, em ordem, e você marca cada carreira terminada."],
  ["Galeria de gráficos prontos", "Desenhos prontos para começar: corações, bichinhos, natureza, e o alfabeto e os números."],
  ["Salva e imprime", "Seus gráficos ficam guardados na sua conta e saem em PDF para imprimir."],
  ["No celular ou no computador", "Entre com seu e-mail e senha de onde estiver."],
];

const PERGUNTAS = [
  ["Nunca usei nada assim. Vou conseguir?", "Sim. Dentro do app tem uma vídeo-aula que mostra uma foto virando gráfico do começo ao fim. Depois, a receita vai te guiando carreira por carreira. Se travar, é só tocar em Ajuda e mandar sua dúvida."],
  ["É mensalidade?", "Não. É um pagamento único e você usa quanto quiser."],
  ["Como recebo o acesso?", "Logo depois da compra chega um e-mail para você criar sua senha. Depois é só entrar no site."],
  ["Preciso saber muito de crochê?", "Saber fazer ponto baixo já basta. A receita diz quantos pontos de cada cor fazer em cada carreira."],
  ["Funciona com qualquer foto?", "Sim. Fotos com o bicho ou a pessoa bem de frente e fundo simples ficam melhores. Desenhos e logos ficam muito nítidos."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia para pedir o dinheiro de volta."],
];

function Compra({ onde, children }: { onde: string; children: string }) {
  return (
    <div className="compra">
      <LinkCompra onde={onde} className="botao comprar">{children} <span aria-hidden="true">→</span></LinkCompra>
      <p><Parcela /> ou <Preco /> à vista. Sem mensalidade, com 7 dias de garantia.</p>
    </div>
  );
}

export default function Inicio() {
  return (
    <main className="inicio">
      <Rastreio />
      <Contador onde="faixa" />
      <header className="topo">
        <div className="wrap">
          <a className="marca" href="/" aria-label="Desenho em Crochê, página inicial"><img src="/icon.svg" width={44} height={44} alt="" />Desenho em Crochê</a>
          <h1>Sua foto vira gráfico de crochê</h1>
          <Prova />
          <LinkCompra onde="topo" className="botao comprar">Quero o meu <span aria-hidden="true">→</span></LinkCompra>
          <p className="preco"><b><Parcela /></b> ou <Preco /> à vista · pagamento único</p>
          <p>Escolha uma foto ou um desenho, diga o tamanho da peça em centímetros e a agulha. O app monta o gráfico e a receita carreira por carreira.</p>
          <ul className="garantias">
            <li>Acesso na hora, no seu e-mail</li>
            <li>Paga uma vez, sem mensalidade</li>
            <li>7 dias de garantia</li>
          </ul>
          <div className="aula-destaque">
            <span className="aula-destaque-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
            <div>
              <b>Inclui vídeo-aula passo a passo</b>
              <span>Dentro do app, um vídeo mostra uma foto virando gráfico do começo ao fim. Com a sua foto, é só fazer igual.</span>
            </div>
          </div>
          <a className="ja-comprei" href="/entrar">Já comprei, quero entrar</a>
          <Contador onde="topo" />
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
          <div className="exemplos" data-ampliar>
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
          <Compra onde="exemplos">Quero fazer o meu</Compra>
        </div>
      </section>

      <section className="secao suave">
        <div className="wrap">
          <h2>Como funciona</h2>
          <div className="como-grade">
          <VideoComo />
          <div className="passos">
            <div className="passo"><b>1. Escolha a foto</b>Foto do netinho, da família, do seu pet ou um desenho.</div>
            <div className="passo"><b>2. Diga o tamanho</b>Largura em cm e a agulha. O app calcula os pontos para linha de amigurumi.</div>
            <div className="passo"><b>3. Crochete</b>Siga a receita, marque as carreiras feitas e baixe o PDF para imprimir.</div>
          </div>
          </div>
          <Compra onde="como-funciona">Quero usar o app</Compra>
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

      <section className="secao">
        <div className="wrap">
          <h2>Perguntas</h2>
          <div className="perguntas">
            {PERGUNTAS.map(([p, r], i) => (
              <details key={p} open={i === 0}><summary>{p}</summary><p>{r}</p></details>
            ))}
          </div>
          <Compra onde="perguntas">Quero o meu agora</Compra>
        </div>
      </section>

      <section className="secao suave">
        <div className="wrap chamada">
          <h2>Comece hoje</h2>
          <p className="valor"><strong><Parcela /></strong> ou <Preco /> à vista, pagamento único</p>
          <p>Sem mensalidade. Gráficos ilimitados. 7 dias de garantia.</p>
          <Contador onde="final" />
          <LinkCompra onde="final" className="botao grande comprar">Quero o meu por <Preco /> <span aria-hidden="true">→</span></LinkCompra>
        </div>
      </section>


      <BarraCompra />
      <Ampliar />
      <footer className="rodape"><div className="wrap"><img src="/icon.svg" width={22} height={22} alt="" className="rodape-ico" />Desenho em Crochê · <a href="/entrar">Entrar</a></div></footer>
    </main>
  );
}
