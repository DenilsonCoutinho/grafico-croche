"use client";
import { useEffect, useState } from "react";
import { Contador, LinkCompra, Parcela, Preco } from "../contador";
import { VideoComo } from "../video-como";

type Fbq = (...args: unknown[]) => void;
const fbq: Fbq = (...a) => (window as unknown as { fbq?: Fbq }).fbq?.(...a);

type Opcao = { v: string; t: string };
type Pergunta = { id: string; titulo: string; opcoes: Opcao[] };

const PERGUNTAS: Pergunta[] = [
  { id: "tipo", titulo: "O que você quer transformar em crochê?", opcoes: [
    { v: "pet", t: "🐶 A foto do meu pet" },
    { v: "neto", t: "👶 A foto do neto ou do filho" },
    { v: "familia", t: "💑 O casal ou a família" },
    { v: "desenho", t: "🎨 Um desenho, nome ou logo" },
  ] },
  { id: "pra", titulo: "Para que vai ser a peça?", opcoes: [
    { v: "presente", t: "🎁 Dar de presente" },
    { v: "casa", t: "🏠 Decorar a minha casa" },
    { v: "vender", t: "💰 Fazer para vender" },
  ] },
  { id: "tempo", titulo: "Há quanto tempo você faz crochê?", opcoes: [
    { v: "comecando", t: "Estou começando agora" },
    { v: "basico", t: "Sei fazer o ponto baixo" },
    { v: "anos", t: "Faço há anos" },
  ] },
  { id: "grafico", titulo: "Você já fez um gráfico de crochê?", opcoes: [
    { v: "nunca", t: "Nunca fiz" },
    { v: "mao", t: "Já fiz à mão e demorou muito" },
    { v: "comprado", t: "Só uso gráfico pronto" },
  ] },
  { id: "dificil", titulo: "O que mais te atrapalha?", opcoes: [
    { v: "cores", t: "Escolher as cores de linha" },
    { v: "contar", t: "Contar os pontos" },
    { v: "tamanho", t: "Acertar o tamanho da peça" },
    { v: "carreira", t: "Me perder nas carreiras" },
  ] },
];

const FOTO: Record<string, { src: string; w: number; h: number; legenda: string }> = {
  pet: { src: "/exemplos/app-vs-peca-cachorro-600.webp", w: 600, h: 538, legenda: "Feito com o app: o gráfico e a peça pronta." },
  neto: { src: "/quiz/irmaos.webp", w: 640, h: 580, legenda: "Imagem ilustrativa." },
  familia: { src: "/quiz/casal.webp", w: 640, h: 853, legenda: "Imagem ilustrativa." },
  desenho: { src: "/exemplos/coracao-em-chamas.jpg", w: 720, h: 900, legenda: "Um desenho com 4 cores, virando quadro de parede." },
};
const O_QUE: Record<string, string> = { pet: "a foto do seu pet", neto: "a foto do seu neto ou filho", familia: "a foto do casal ou da família", desenho: "o seu desenho, nome ou logo" };
const VIRA: Record<string, string> = { presente: "um presente que ninguém mais vai ter", casa: "uma peça linda para a sua casa", vender: "peças personalizadas para vender" };
const TEMPO: Record<string, string> = {
  comecando: "Saber o ponto baixo já basta. A vídeo-aula dentro do app mostra o caminho do começo ao fim.",
  basico: "O ponto baixo que você já sabe é tudo o que precisa.",
  anos: "Com a sua experiência, a peça anda rápido: o trabalho difícil, o gráfico, o app faz.",
};
const GRAFICO: Record<string, string> = {
  nunca: "Você não precisa montar o gráfico: escolhe a foto e o app monta sozinho.",
  mao: "Nada de passar horas pintando quadradinho: o gráfico fica pronto em segundos.",
  comprado: "Agora o gráfico é da foto que você quiser, não só dos que já estão prontos.",
};
const DIFICIL: Record<string, string> = {
  cores: "O app escolhe as cores de linha e diz quantos pontos de cada cor você vai usar.",
  contar: "A receita diz quantos pontos de cada cor fazer, carreira por carreira.",
  tamanho: "Você diz o tamanho da peça em centímetros e a agulha, e o app calcula os pontos.",
  carreira: "Você marca cada carreira que terminar e nunca se perde.",
};
const MAIS_VALOR = "Peças personalizadas, com a foto da cliente, costumam valer mais que as peças comuns.";

export function Quiz() {
  const [passo, setPasso] = useState(0);
  const [resp, setResp] = useState<Record<string, string>>({});
  const fim = passo >= PERGUNTAS.length;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (fim) fbq("trackCustom", "QuizResultado", resp);
  }, [passo]); // eslint-disable-line react-hooks/exhaustive-deps

  const escolher = (id: string, v: string) => {
    setResp((r) => ({ ...r, [id]: v }));
    if (passo === 0) fbq("trackCustom", "QuizInicio");
    fbq("trackCustom", "QuizResposta", { pergunta: id, resposta: v, passo: passo + 1 });
    setTimeout(() => setPasso((p) => p + 1), 180);
  };

  if (!fim) {
    const q = PERGUNTAS[passo];
    return (
      <section className="quiz-cartao" aria-live="polite">
        {passo === 0 && (
          <div className="quiz-capa">
            <img src="/exemplos/app-vs-peca-cachorro-600.webp" width={600} height={538} alt="À esquerda, o gráfico de um cachorro feito no app; à direita, a peça de crochê pronta" />
            <p className="quiz-capa-texto">Responda 5 perguntas rápidas e veja como transformar a sua foto em crochê.</p>
          </div>
        )}
        <div className="quiz-progresso" aria-hidden="true"><span style={{ width: `${(passo / PERGUNTAS.length) * 100}%` }} /></div>
        <p className="quiz-conta">Pergunta {passo + 1} de {PERGUNTAS.length}</p>
        <h2>{q.titulo}</h2>
        <div className="quiz-opcoes">
          {q.opcoes.map((o) => (
            <button key={o.v} className={resp[q.id] === o.v ? "marcada" : ""} onClick={() => escolher(q.id, o.v)}>{o.t}</button>
          ))}
        </div>
        {passo === 0 ? (
          <p className="quiz-nota"><a href="/entrar">Já comprei, quero entrar</a> · <a href="/?v=pagina">Ver a página do app</a></p>
        ) : (
          <button className="quiz-voltar" onClick={() => setPasso((p) => p - 1)}>Voltar</button>
        )}
      </section>
    );
  }

  const f = FOTO[resp.tipo] ?? FOTO.pet;
  const pontos = [GRAFICO[resp.grafico], DIFICIL[resp.dificil], TEMPO[resp.tempo], resp.pra === "vender" ? MAIS_VALOR : ""].filter(Boolean);
  return (
    <>
      <Contador onde="faixa" />
      <section className="quiz-cartao quiz-resultado">
        <p className="quiz-conta">Seu resultado</p>
        <h1>Dá para transformar {O_QUE[resp.tipo] ?? "a sua foto"} em {VIRA[resp.pra] ?? "crochê"}</h1>
        <p className="quiz-sub">Veja o app funcionando: a foto vira gráfico, com as cores e a receita.</p>
        <VideoComo />
        <h2>O que você recebe</h2>
        <ul className="quiz-pontos">
          <li>O app que transforma em gráfico as fotos que você quiser</li>
          <li>A lista de cores de linha, com quantos pontos de cada cor</li>
          <li>A receita carreira por carreira, com marcador do que já fez</li>
          <li>Vídeo-aula passo a passo dentro do app</li>
          <li>Acesso para sempre, sem mensalidade</li>
        </ul>
        <Comprar onde="quiz" />
        <h2>Por que serve para você</h2>
        <ul className="quiz-pontos">{pontos.map((p) => <li key={p}>{p}</li>)}</ul>
        <figure className="quiz-foto">
          <img src={f.src} width={f.w} height={f.h} alt="" loading="lazy" />
          <figcaption>{f.legenda}</figcaption>
        </figure>
        <div className="aula-destaque">
          <span className="aula-destaque-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
          <div>
            <b>Inclui vídeo-aula passo a passo</b>
            <span>Dentro do app, um vídeo mostra uma foto virando gráfico do começo ao fim. Com a sua foto, é só fazer igual.</span>
          </div>
        </div>
        <div className="quiz-garantia">
          <b>7 dias de garantia</b>
          <span>Testou e não gostou? Em até 7 dias você pede o seu dinheiro de volta.</span>
        </div>
        <Comprar onde="quiz-fim" />
        <a className="quiz-voltar" href="/?v=pagina">Ver a página completa do app</a>
      </section>
    </>
  );
}

function Comprar({ onde }: { onde: string }) {
  return (
    <div className="quiz-comprar">
      <LinkCompra onde={onde} className="botao comprar">Quero transformar minha foto <span aria-hidden="true">→</span></LinkCompra>
      <p className="quiz-preco"><b><Parcela /></b> ou <Preco /> à vista · pagamento único</p>
      <p className="quiz-seguro">Acesso na hora, no seu e-mail · Funciona no celular e no computador</p>
    </div>
  );
}
