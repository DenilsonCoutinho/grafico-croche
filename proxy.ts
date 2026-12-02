import { NextResponse, type NextRequest } from "next/server";
import { usuarioAtivo } from "@/lib/acesso";

// Quem já está logado (e com acesso ativo) vai direto para o aplicativo
export async function proxy(request: NextRequest) {
  const temSessao = request.cookies.getAll().some((c) => c.name.endsWith("session_token"));
  if (!temSessao) return NextResponse.next();
  try {
    if (await usuarioAtivo(request.headers)) return NextResponse.redirect(new URL("/painel", request.url));
  } catch {
    // se o banco falhar, mostra a página normal
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/entrar"],
};
