import { Resend } from "resend";

// E-mails pelo Resend (resend.com): precisa da chave da API e de um remetente de domínio verificado
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const NOME_APP = process.env.NEXT_PUBLIC_APP_NAME || "Gráfico de Crochê";

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function layout(titulo: string, texto: string, botao: string, url: string) {
  return `<!doctype html><html><body style="margin:0;background:#fbe6ed;font-family:Arial,Helvetica,sans-serif;color:#2a1830">
  <div style="max-width:520px;margin:0 auto;padding:32px 20px">
    <div style="background:#ffffff;border-radius:16px;padding:28px">
      <p style="margin:0 0 6px;color:#c93a64;font-weight:bold">${esc(NOME_APP)}</p>
      <h1 style="margin:0 0 14px;font-size:24px">${esc(titulo)}</h1>
      <p style="margin:0 0 22px;font-size:16px;line-height:1.5">${texto}</p>
      <a href="${esc(url)}" style="display:inline-block;background:#c93a64;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:12px">${esc(botao)}</a>
      <p style="margin:22px 0 0;font-size:13px;color:#6d5a70">Se o botão não abrir, copie este endereço no navegador:<br>${esc(url)}</p>
    </div>
  </div></body></html>`;
}

export async function enviarCriarSenha(email: string, url: string, primeiraVez: boolean) {
  const titulo = primeiraVez ? "Seu acesso chegou!" : "Trocar sua senha";
  const texto = primeiraVez
    ? "Obrigada pela compra! Para começar a transformar suas fotos em gráficos de crochê, toque no botão e crie a sua senha. O link vale por 3 dias."
    : "Recebemos um pedido para trocar a sua senha. Toque no botão para escolher uma nova. Se não foi você, pode ignorar este e-mail.";
  // sem Resend configurado (no computador, em teste): só mostra o link no terminal
  if (!resend) {
    console.log(`[e-mail não enviado: falta RESEND_API_KEY] ${email}: ${url}`);
    return;
  }
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM || `${NOME_APP} <onboarding@resend.dev>`,
    to: email,
    subject: primeiraVez ? `Crie sua senha do ${NOME_APP}` : `Trocar a senha do ${NOME_APP}`,
    html: layout(titulo, texto, primeiraVez ? "Criar minha senha" : "Escolher nova senha", url),
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

// Para onde vão as mensagens do formulário "Ajuda" do app
export const SUPORTE_EMAIL = process.env.SUPORTE_EMAIL || "kairecursos@gmail.com";

export async function enviarSuporte(nome: string, email: string, mensagem: string, emailConta: string) {
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#2a1830">
  <p><b>Nome:</b> ${esc(nome)}<br><b>E-mail:</b> ${esc(email)}<br><b>Conta no app:</b> ${esc(emailConta)}</p>
  <p style="white-space:pre-wrap;background:#fbe6ed;padding:14px;border-radius:10px">${esc(mensagem)}</p>
  <p style="color:#6d5a70;font-size:13px">Para responder, é só clicar em Responder: vai direto para ${esc(email)}.</p></div>`;
  if (!resend) {
    console.log(`[suporte não enviado: falta RESEND_API_KEY] ${nome} <${email}>: ${mensagem}`);
    return;
  }
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM || `${NOME_APP} <onboarding@resend.dev>`,
    to: SUPORTE_EMAIL,
    replyTo: email,
    subject: `Dúvida no app: ${nome}`,
    html,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}

export async function enviarFeedback(nota: number, comentario: string, nome: string, email: string) {
  const estrelas = "★".repeat(nota) + "☆".repeat(5 - nota);
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#2a1830">
  <p style="font-size:28px;color:#c93a64;margin:0 0 6px">${estrelas}</p>
  <p style="margin:0 0 12px"><b>Nota:</b> ${nota} de 5<br><b>Cliente:</b> ${esc(nome || "-")} (${esc(email)})</p>
  ${comentario ? `<p style="white-space:pre-wrap;background:#fbe6ed;padding:14px;border-radius:10px">${esc(comentario)}</p>` : `<p style="color:#6d5a70">Sem comentário.</p>`}
  <p style="color:#6d5a70;font-size:13px">Clique em Responder para falar com a cliente.</p></div>`;
  if (!resend) {
    console.log(`[feedback não enviado: falta RESEND_API_KEY] ${nota}/5 ${email}: ${comentario}`);
    return;
  }
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM || `${NOME_APP} <onboarding@resend.dev>`,
    to: SUPORTE_EMAIL,
    replyTo: email,
    subject: `Opinião sobre o app: ${estrelas} (${nome || email})`,
    html,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
