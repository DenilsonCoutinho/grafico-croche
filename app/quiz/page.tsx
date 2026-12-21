import type { Metadata } from "next";
import { Rastreio } from "../rastreio";
import { Quiz } from "./quiz";

export const metadata: Metadata = {
  title: "Quiz: o que você pode fazer em crochê com uma foto | Desenho em Crochê",
  description: "5 perguntas rápidas para ver como o Desenho em Crochê transforma a sua foto em gráfico de crochê.",
};

export default function PaginaQuiz() {
  return (
    <main className="inicio quiz">
      <Rastreio />
      <div className="quiz-fundo">
        <a className="marca" href="/" aria-label="Desenho em Crochê, página inicial"><img src="/icon.svg" width={40} height={40} alt="" />Desenho em Crochê</a>
        <Quiz />
      </div>
    </main>
  );
}
