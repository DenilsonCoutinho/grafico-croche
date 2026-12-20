"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { CampoSenha } from "../campo-senha";

export default function Entrar() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("email")) setEmail(q.get("email") || "");
    setPronto(q.get("pronto") === "1");
  }, []);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const { error } = await authClient.signIn.email({ email: email.trim(), password: senha });
    setEnviando(false);
    if (error) {
      if (error.code === "INVALID_ORIGIN") {
        setErro("Abra o site pelo endereço www.desenhoemcroche.com e tente de novo.");
        return;
      }
      if (!error.status) {
        setErro("Sem conexão com a internet. Confira e tente de novo.");
        return;
      }
      if (error.status === 429) {
        setErro("Muitas tentativas seguidas. Espere um minuto e tente de novo.");
        return;
      }
      setErro(
        error.status === 403 || error.status === 401
          ? "E-mail ou senha errados, ou a compra ainda não foi liberada. Use o mesmo e-mail da compra."
          : "Não deu para entrar agora. Tente de novo.",
      );
      return;
    }
    setEnviando(true);
    window.location.href = "/painel";
  }

  return (
    <main className="cartao">
      <h1>Entrar</h1>
      {pronto ? <p className="msg ok" role="status">Senha criada! Agora é só entrar.</p> : <p>Use o e-mail da sua compra.</p>}
      <form onSubmit={entrar}>
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="senha">Senha</label>
        <CampoSenha id="senha" autoComplete="current-password" value={senha} onChange={setSenha} />
        <button className="botao" disabled={enviando} aria-busy={enviando}>{enviando && <span className="gira" aria-hidden="true" />}{enviando ? "Entrando..." : "Entrar"}</button>
      </form>
      {erro && <p className="msg erro" role="alert">{erro}</p>}
      <div className="links">
        <a href="/esqueci-senha">Esqueci a senha</a>
        <a href="/">Ainda não comprei</a>
      </div>
    </main>
  );
}
