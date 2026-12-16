// Desenho em Crochê: service worker simples.
// Só cuida das páginas: busca sempre na internet e, se estiver sem conexão, mostra um aviso.
// Não guarda nada em cache, então o app nunca fica desatualizado.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request).catch(
      () =>
        new Response(
          '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sem internet</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.5 system-ui,sans-serif;background:#c93a64;color:#fff;text-align:center;padding:24px"><div><p style="font-size:22px;font-weight:600;margin:0 0 8px">Sem internet</p><p style="margin:0 0 20px">Confira a conexão do celular e tente de novo.</p><button onclick="location.reload()" style="font:600 17px system-ui;padding:14px 28px;border:0;border-radius:12px;background:#fff;color:#a82a50">Tentar de novo</button></div></body></html>',
          { headers: { "content-type": "text/html; charset=utf-8" } }
        )
    )
  );
});
