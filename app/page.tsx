const CHECKOUT = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#";

export default function Inicio() {
  return (
    <main>
      <header className="topo">
        <div className="wrap">
          <h1>Sua foto vira gráfico de crochê</h1>
          <p>Escolha uma foto ou um desenho, diga o tamanho da peça em centímetros e a agulha. O app monta o gráfico e a receita carreira por carreira.</p>
          <div className="acoes">
            <a className="botao claro" href={CHECKOUT}>Quero o meu</a>
            <a className="botao" style={{ background: "#2a1830" }} href="/entrar">Já comprei: entrar</a>
          </div>
        </div>
      </header>
      <section className="secao">
        <div className="wrap">
          <h2>Como funciona</h2>
          <div className="passos">
            <div className="passo"><b>1. Escolha a foto</b>Foto do seu pet, um desenho, um coração, um logo.</div>
            <div className="passo"><b>2. Diga o tamanho</b>Largura em cm e a agulha. O app calcula os pontos para linha de amigurumi.</div>
            <div className="passo"><b>3. Crochete</b>Siga a receita, marque as carreiras feitas e baixe o PDF para imprimir.</div>
          </div>
        </div>
      </section>
    </main>
  );
}
