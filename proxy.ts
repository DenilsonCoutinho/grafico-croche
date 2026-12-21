import { NextResponse, type NextRequest } from "next/server";
import { usuarioAtivo } from "@/lib/acesso";

// Quem já está logado (e com acesso ativo) vai direto para o aplicativo
export async function proxy(request: NextRequest) {
  const temSessao = request.cookies.getAll().some((c) => c.name.endsWith("session_token"));
  if (temSessao) {
    try {
      if (await usuarioAtivo(request.headers)) return NextResponse.redirect(new URL("/painel", request.url));
    } catch {
      // se o banco falhar, mostra a página normal
    }
  }
  if (request.nextUrl.pathname === "/") return testeAB(request);
  return NextResponse.next();
}

// Teste A/B na página inicial: metade vê o quiz, metade vê a página de vendas.
// A pessoa fica sempre na mesma versão (cookie de 60 dias).
// ?v=quiz ou ?v=pagina mostra uma versão sem mudar o sorteio da pessoa.
const COOKIE_AB = "dc_ab";
function testeAB(request: NextRequest) {
  const forcado = request.nextUrl.searchParams.get("v");
  if (forcado === "quiz") return NextResponse.rewrite(new URL("/quiz", request.url));
  if (forcado === "pagina") return NextResponse.next();
  let v = request.cookies.get(COOKIE_AB)?.value;
  const novo = v !== "quiz" && v !== "pagina";
  if (novo) v = Math.random() < 0.5 ? "quiz" : "pagina";
  const res = v === "quiz" ? NextResponse.rewrite(new URL("/quiz", request.url)) : NextResponse.next();
  if (novo) res.cookies.set(COOKIE_AB, v!, { maxAge: 60 * 60 * 24 * 60, path: "/", sameSite: "lax" });
  return res;
}

export const config = {
  matcher: ["/", "/entrar"],
};
