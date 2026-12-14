import { readFile } from "node:fs/promises";
import path from "node:path";
import { usuarioAtivo } from "@/lib/acesso";

// A ferramenta só abre para quem está logada e com a compra ativa
export async function GET(req: Request) {
  const u = await usuarioAtivo(req.headers);
  if (!u) return Response.redirect(new URL("/entrar", req.url), 303);
  const html = await readFile(path.join(process.cwd(), "ferramenta", "ferramenta.html"), "utf8");
  const nome = JSON.stringify((u.name || "").slice(0, 60)).replace(/</g, "\\u003c");
  const email = JSON.stringify(u.email || "").replace(/</g, "\\u003c");
  return new Response(html.replace("/*__USUARIA__*/", `window.__USUARIA__=${nome};window.__EMAIL__=${email};`), {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  });
}
