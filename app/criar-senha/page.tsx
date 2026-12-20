"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { CampoSenha } from "../campo-senha";

// Mensagem de erro ao entrar, igual à da página "Entrar"
function erroEntrar(error: { status?: number; code?: string }) {
  if (error.code === "INVALID_ORIGIN") return "Abra o site pelo endereço www.desenhoemcroche.com e tente de novo.";
  if (!error.status) return "Sem conexão com a internet. Confira e tente de novo.";
  if (error.status === 429) return "Muitas tentativas seguidas. Espere um minuto e tente de novo.";
  if (error.status === 403 || error.status === 401) return "E-mail ou senha errados. Use o mesmo e-mail da compra.";
  return "Não deu para entrar agora. Tente de novo.";
}

export default function CriarSenha() {
  const [token, setToken] = useState("");
  const [novo, setNovo] = useState(false);
  const [linkRuim, setLinkRuim] = useState(false);
  const [vendo, setVendo] = useState(true); // conferindo se a pessoa já está logada
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senha2, setSenha2] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const ruim = !q.get("token") || q.get("error") === "INVALID_TOKEN";
    setToken(q.get("token") || "");
    setNovo(q.get("novo") === "1");
    setEmail(q.get("email") || "");
    setLinkRuim(ruim);
    if (!ruim) { setVendo(false); return; }
    // Muita gente abre de novo o link do e-mail para entrar no app.
    // Se já estiver logada, vai direto para o app em vez de ver "link vencido".
    authClient.getSession().then(({ data }) => {
      if (data?.user) window.location.replace("/painel");
      else setVendo(false);
    }).catch(() => setVendo(false));
  }, []);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (senha.length < 6) return setErro("A senha precisa ter pelo menos 6 letras ou números.");
    if (senha !== senha2) return setErro("As duas senhas estão diferentes.");
    setEnviando(true);
    const { error } = await authClient.resetPassword({ newPassword: senha, token });
    if (error) {
      setEnviando(false);
      return setErro(
        !error.status
          ? "Sem conexão com a internet. Confira e tente de novo."
          : "Esse link venceu ou já foi usado. Peça um novo em \"Esqueci a senha\".",
      );
    }
    // Senha criada: já entra no app, sem pedir para digitar tudo de novo
    if (email) {
      const r = await authClient.signIn.email({ email, password: senha });
      if (!r.error) { window.location.href = "/painel"; return; }
    }
    window.location.href = `/entrar?pronto=1${email ? `&email=${encodeURIComponent(email)}` : ""}`;
  }

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const { error } = await authClient.signIn.email({ email: email.trim(), password: senha });
    if (error) { setEnviando(false); return setErro(erroEntrar(error)); }
    window.location.href = "/painel";
  }

  if (vendo)
    return (
      <main className="cartao">
        <p><span className="gira" aria-hidden="true" /> Abrindo...</p>
      </main>
    );

  if (linkRuim)
    return (
      <main className="cartao">
        <h1>Esse link já foi usado</h1>
        <p>Se você já criou sua senha, é só entrar com seu e-mail e senha.</p>
        <form onSubmit={entrar}>
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="senha">Senha</label>
          <CampoSenha id="senha" autoComplete="current-password" value={senha} onChange={setSenha} />
          <button className="botao" disabled={enviando} aria-busy={enviando}>{enviando && <span className="gira" aria-hidden="true" />}{enviando ? "Entrando..." : "Entrar no app"}</button>
        </form>
        {erro && <p className="msg erro" role="alert">{erro}</p>}
        <div className="links">
          <a href="/esqueci-senha">Esqueci a senha</a>
          <a href="/esqueci-senha">Ainda não criei minha senha</a>
        </div>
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
        <button className="botao" disabled={enviando || !token} aria-busy={enviando}>{enviando && <span className="gira" aria-hidden="true" />}{enviando ? "Salvando..." : "Salvar senha e entrar"}</button>
      </form>
      {erro && <p className="msg erro" role="alert">{erro}</p>}
    </main>
  );
}
