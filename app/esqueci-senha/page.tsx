"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [feito, setFeito] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const { error } = await authClient.requestPasswordReset({ email: email.trim(), redirectTo: `${window.location.origin}/criar-senha?email=${encodeURIComponent(email.trim())}` });
    setEnviando(false);
    if (error) {
      setErro(
        !error.status
          ? "Sem conexão com a internet. Confira e tente de novo."
          : error.status === 429
            ? "Muitos pedidos seguidos. Espere um minuto e tente de novo."
            : "Não deu para mandar o link agora. Tente de novo.",
      );
      return;
    }
    setFeito(true);
  }

  return (
    <main className="cartao">
      <h1>Esqueci a senha</h1>
      <p>Digite o e-mail da compra. Vamos mandar um link para você escolher uma senha nova.</p>
      {feito ? (
        <p className="msg ok" role="status">Pronto! Se esse e-mail tiver uma compra, o link chega em alguns minutos. Olhe também a caixa de spam.</p>
      ) : (
        <form onSubmit={enviar}>
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          {erro && <p className="msg erro" role="alert">{erro}</p>}
          <button className="botao" disabled={enviando} aria-busy={enviando}>{enviando && <span className="gira" aria-hidden="true" />}{enviando ? "Enviando..." : "Mandar o link"}</button>
        </form>
      )}
      <div className="links"><a href="/entrar">Voltar para entrar</a></div>
    </main>
  );
}
