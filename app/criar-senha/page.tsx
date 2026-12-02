"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { CampoSenha } from "../campo-senha";

export default function CriarSenha() {
  const [token, setToken] = useState("");
  const [novo, setNovo] = useState(false);
  const [linkRuim, setLinkRuim] = useState(false);
  const [senha, setSenha] = useState("");
  const [senha2, setSenha2] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setToken(q.get("token") || "");
    setNovo(q.get("novo") === "1");
    setLinkRuim(!q.get("token") || q.get("error") === "INVALID_TOKEN");
  }, []);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (senha.length < 6) return setErro("A senha precisa ter pelo menos 6 letras ou números.");
    if (senha !== senha2) return setErro("As duas senhas estão diferentes.");
    setEnviando(true);
    const { error } = await authClient.resetPassword({ newPassword: senha, token });
    setEnviando(false);
    if (error)
      return setErro(
        !error.status
          ? "Sem conexão com a internet. Confira e tente de novo."
          : "Esse link venceu ou já foi usado. Peça um novo em \"Esqueci a senha\".",
      );
    window.location.href = "/entrar?pronto=1";
  }

  if (linkRuim)
    return (
      <main className="cartao">
        <h1>Link vencido</h1>
        <p>Esse link não vale mais. Peça um novo e ele chega no seu e-mail.</p>
        <a className="botao" href="/esqueci-senha">Pedir um link novo</a>
      </main>
    );

  return (
    <main className="cartao">
      <h1>{novo ? "Crie sua senha" : "Senha nova"}</h1>
      <p>{novo ? "Falta só isso para você começar!" : "Escolha uma senha nova para entrar."}</p>
      <form onSubmit={salvar}>
        <label htmlFor="s1">Senha</label>
        <CampoSenha id="s1" autoComplete="new-password" value={senha} onChange={setSenha} />
        <label htmlFor="s2">Repita a senha</label>
        <CampoSenha id="s2" autoComplete="new-password" value={senha2} onChange={setSenha2} />
        <button className="botao" disabled={enviando || !token} aria-busy={enviando}>{enviando && <span className="gira" aria-hidden="true" />}{enviando ? "Salvando..." : "Salvar senha"}</button>
      </form>
      {erro && <p className="msg erro" role="alert">{erro}</p>}
    </main>
  );
}
