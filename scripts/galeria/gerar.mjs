// Gera os gráficos prontos da Galeria (desenhos originais, em 2 tamanhos).
// Uso: node scripts/galeria/gerar.mjs  -> escreve lib/galeria.json e scripts/galeria/preview-*.png
import { writeFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, "..", "..");

// ponto x carreira na linha de amigurumi com agulha 3,5 mm (19 pontos x 21 carreiras em 10 cm)
const RATIO = 19 / 21;
const TAM = { p: 11, m: 19 }; // largura do desenho (sem o ponto de fundo de cada lado)

// ---------- cores (linha) ----------
const C = {
  ".": [255, 255, 255], // fundo branco
  w: [255, 255, 255], k: [45, 38, 45], s: [200, 200, 205], S: [140, 140, 148],
  R: [214, 40, 57], r: [240, 110, 110], P: [242, 128, 168], p: [250, 196, 210], V: [140, 30, 70],
  O: [245, 138, 36], Y: [250, 205, 50], y: [255, 236, 150], G: [70, 160, 75], g: [160, 210, 105],
  D: [35, 105, 60], B: [55, 115, 205], b: [150, 200, 240], L: [150, 105, 200], l: [205, 180, 235],
  N: [135, 85, 50], n: [205, 155, 105], c: [245, 225, 190], T: [80, 180, 170],
};

// ---------- formas (coordenadas: largura 1, altura H) ----------
const circ = (cx, cy, rr) => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= rr * rr;
const elip = (cx, cy, rx, ry, ang = 0) => {
  const co = Math.cos(ang), si = Math.sin(ang);
  return (x, y) => { const dx = x - cx, dy = y - cy, u = dx * co + dy * si, v = -dx * si + dy * co; return (u / rx) ** 2 + (v / ry) ** 2 <= 1; };
};
const ret = (x0, y0, x1, y1) => (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const poli = (pts) => (x, y) => {
  let d = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
};
const anel = (cx, cy, r0, r1, ymax = 99) => (x, y) => { const d = Math.hypot(x - cx, y - cy); return d >= r0 && d <= r1 && y <= ymax; };
const e = (...fs) => (x, y) => fs.every((f) => f(x, y));
const ou = (...fs) => (x, y) => fs.some((f) => f(x, y));
const nao = (f) => (x, y) => !f(x, y);
const estrela = (cx, cy, R, r, n = 5, rot = -Math.PI / 2) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; pts.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); }
  return poli(pts);
};

// desenha: camadas [cor, forma], pontos fixos [cor, x, y, tamanhos?]
function rasterizar(d, W) {
  const H = d.H, rows = Math.max(3, Math.round((W * H) / RATIO));
  const g = [];
  const S = 5;
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < W; c++) {
      const cont = {};
      for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) {
        const x = (c + (i + 0.5) / S) / W, y = ((r + (j + 0.5) / S) / rows) * H;
        let cor = ".";
        for (const [k, f] of d.camadas) if (f(x, y)) cor = k;
        cont[cor] = (cont[cor] || 0) + 1;
      }
      let best = ".", bn = -1;
      for (const [k, n] of Object.entries(cont)) if (n > bn || (n === bn && k !== ".")) { best = k; bn = n; }
      row.push(best);
    }
    g.push(row);
  }
  for (const [k, x, y, so] of d.pontos || []) {
    if (so && so !== (W === TAM.p ? "p" : "m")) continue;
    const c = Math.min(W - 1, Math.floor(x * W)), r = Math.min(rows - 1, Math.floor((y / H) * rows));
    g[r][c] = k;
  }
  if (d.espelhar) for (const row of g) for (let c = 0; c < W >> 1; c++) row[W - 1 - c] = row[c];
  if (d.depois) d.depois(g, W, rows);
  return g;
}

// coração aprovado (o mesmo da ferramenta)
function heartGrid(w, chh) {
  const R = w * 0.27, cx1 = w * 0.27, cx2 = w * 0.73, H = w * 0.8, rows = Math.round(H / chh) + 1;
  const inside = (x, y) => { if ((x - cx1) ** 2 + (y - R) ** 2 <= R * R || (x - cx2) ** 2 + (y - R) ** 2 <= R * R) return true; if (y < R || y > H) return false; const t = (y - R) / (H - R); return Math.abs(x - w / 2) <= (w / 2) * (1 - t) + 0.15; };
  let g = []; for (let r = 0; r < rows; r++) { const row = []; for (let c = 0; c < w; c++) row.push(inside(c + 0.5, (r + 0.5) * chh) ? 1 : 0); g.push(row); }
  for (const c of (w % 2 ? [w >> 1] : [w / 2 - 1, w / 2])) g[0][c] = 0;
  for (const row of g) for (let c = 0; c < w >> 1; c++) row[w - 1 - c] = row[c];
  g = g.filter((row) => row.some((v) => v));
  for (let r = 2; r < g.length; r++) for (let c = 1; c < w - 1; c++) if (!g[r][c] && g[r][c - 1] && g[r][c + 1]) g[r][c] = 1;
  let best = 0; g.forEach((row) => { const n = row.reduce((a, b) => a + b, 0); if (n > best) best = n; });
  const first = g.findIndex((row) => row.reduce((a, b) => a + b, 0) === best), top = g.slice(0, first);
  const full = Math.max(1, Math.round(w * 0.3)), fullRow = g[first].slice(), out = top.slice();
  for (let i = 0; i < full; i++) out.push(fullRow.slice());
  const vrow = (wd) => { const row = new Array(w).fill(0), s = (w - wd) / 2; for (let c = s; c < s + wd; c++) row[c] = 1; return row; };
  if (w >= 11 && best - 2 >= 1) out.push(vrow(best - 2));
  for (let wd = best - 2; wd >= 1; wd -= 2) out.push(vrow(wd));
  return out;
}

// ---------- os desenhos ----------
const DES = [];
const add = (grupo, id, nome, d) => DES.push({ grupo, id, nome, d });

// Amor e símbolos
add("amor", "coracao", "Coração", {
  feito: (W) => heartGrid(W, RATIO).map((row, r) => row.map((v, c) => (v ? (W > 11 && r === 2 && c === 3 ? "p" : "R") : "."))),
});
add("amor", "estrela", "Estrela", { H: 0.97, camadas: [["Y", estrela(0.5, 0.55, 0.53, 0.25)]], espelhar: true });
add("amor", "lua", "Lua", { H: 1, camadas: [["Y", e(circ(0.5, 0.5, 0.48), nao(circ(0.72, 0.38, 0.4)))]] });
add("amor", "sol", "Sol", {
  H: 1,
  camadas: [
    ["O", estrela(0.5, 0.5, 0.5, 0.33, 8, -Math.PI / 2)],
    ["Y", circ(0.5, 0.5, 0.3)],
  ],
  pontos: [["k", 0.39, 0.45, "m"], ["k", 0.61, 0.45, "m"], ["O", 0.5, 0.6, "m"]],
});
add("amor", "arco-iris", "Arco-íris", {
  H: 0.62,
  camadas: [
    ["R", anel(0.5, 0.62, 0.45, 0.53)], ["O", anel(0.5, 0.62, 0.37, 0.45)], ["Y", anel(0.5, 0.62, 0.29, 0.37)],
    ["G", anel(0.5, 0.62, 0.21, 0.29)], ["B", anel(0.5, 0.62, 0.13, 0.21)],
  ],
  depois: (g, W, R) => { // apaga o "miolo" azul: arco-íris vazado embaixo
    const cx = (W - 1) / 2; for (let r = 0; r < R; r++) for (let c = 0; c < W; c++) if (g[r][c] === "B" && Math.abs(c - cx) < W * 0.08 && r > R * 0.7) g[r][c] = "B";
  },
});
add("amor", "trevo", "Trevo de 4 folhas", {
  H: 1.05,
  camadas: [
    ["D", poli([[0.48, 0.55], [0.56, 0.55], [0.74, 1.05], [0.66, 1.05]])],
    ["G", ou(circ(0.31, 0.3, 0.2), circ(0.69, 0.3, 0.2), circ(0.31, 0.66, 0.2), circ(0.69, 0.66, 0.2), circ(0.5, 0.48, 0.15))],
  ],
});
add("amor", "cruz", "Cruz", { H: 1.3, camadas: [["N", ou(ret(0.36, 0, 0.64, 1.3), ret(0.04, 0.3, 0.96, 0.58))]], espelhar: true });
add("amor", "nuvem", "Nuvem", {
  H: 0.62,
  camadas: [["b", ou(circ(0.3, 0.38, 0.2), circ(0.55, 0.28, 0.26), circ(0.78, 0.42, 0.18), ret(0.1, 0.4, 0.92, 0.6), circ(0.12, 0.47, 0.12))]],
  pontos: [["k", 0.4, 0.38, "m"], ["k", 0.64, 0.38, "m"], ["P", 0.33, 0.47, "m"], ["P", 0.71, 0.47, "m"]],
});

// Bichinhos
const olhos = (y, dx = 0.17, k = "k") => [[k, 0.5 - dx, y], [k, 0.5 + dx - 0.001, y]];
add("bichos", "gato", "Gatinho", {
  H: 0.95,
  camadas: [
    ["O", ou(poli([[0.06, 0.02], [0.4, 0.3], [0.08, 0.5]]), poli([[0.94, 0.02], [0.6, 0.3], [0.92, 0.5]]), elip(0.5, 0.58, 0.47, 0.37))],
    ["p", ou(poli([[0.13, 0.13], [0.3, 0.3], [0.14, 0.38]]), poli([[0.87, 0.13], [0.7, 0.3], [0.86, 0.38]]))],
  ],
  pontos: [...olhos(0.52), ["P", 0.5, 0.66], ["k", 0.12, 0.66, "m"], ["k", 0.88, 0.66, "m"]],
  espelhar: true,
});
add("bichos", "cachorro", "Cachorrinho", {
  H: 0.95,
  camadas: [
    ["n", elip(0.5, 0.5, 0.36, 0.42)],
    ["N", ou(elip(0.13, 0.45, 0.13, 0.3, -0.25), elip(0.87, 0.45, 0.13, 0.3, 0.25))],
    ["c", elip(0.5, 0.72, 0.2, 0.16)],
  ],
  pontos: [...olhos(0.44, 0.15), ["k", 0.5, 0.66], ["P", 0.5, 0.82, "m"]],
  espelhar: true,
});
add("bichos", "coelho", "Coelhinho", {
  H: 1.3,
  camadas: [
    ["s", ou(elip(0.33, 0.3, 0.12, 0.3), elip(0.67, 0.3, 0.12, 0.3), elip(0.5, 0.88, 0.42, 0.36))],
    ["p", ou(elip(0.33, 0.3, 0.05, 0.22), elip(0.67, 0.3, 0.05, 0.22))],
  ],
  pontos: [...olhos(0.84, 0.17), ["P", 0.5, 0.98], ["P", 0.2, 1.0, "m"], ["P", 0.8, 1.0, "m"]],
  espelhar: true,
});
add("bichos", "urso", "Ursinho", {
  H: 0.95,
  camadas: [
    ["N", ou(circ(0.17, 0.2, 0.16), circ(0.83, 0.2, 0.16), elip(0.5, 0.56, 0.45, 0.39))],
    ["n", ou(circ(0.17, 0.2, 0.07), circ(0.83, 0.2, 0.07), elip(0.5, 0.72, 0.19, 0.15))],
  ],
  pontos: [...olhos(0.5, 0.17), ["k", 0.5, 0.67]],
  espelhar: true,
});
add("bichos", "patinha", "Patinha", {
  H: 1,
  camadas: [["N", ou(elip(0.5, 0.7, 0.28, 0.24), elip(0.13, 0.4, 0.12, 0.15), elip(0.36, 0.18, 0.12, 0.16), elip(0.64, 0.18, 0.12, 0.16), elip(0.87, 0.4, 0.12, 0.15))]],
  espelhar: true,
});
add("bichos", "peixe", "Peixinho", {
  H: 0.66,
  camadas: [
    ["O", ou(elip(0.42, 0.33, 0.38, 0.27), poli([[0.68, 0.33], [0.99, 0.05], [0.99, 0.61]]))],
    ["Y", ou(poli([[0.3, 0.09], [0.5, 0.09], [0.4, 0.17]]), poli([[0.82, 0.18], [0.94, 0.12], [0.94, 0.3]]))],
  ],
  pontos: [["k", 0.2, 0.28], ["w", 0.2, 0.22, "m"]],
});
add("bichos", "borboleta", "Borboleta", {
  H: 0.85,
  camadas: [
    ["P", ou(elip(0.27, 0.27, 0.24, 0.25, 0.3), elip(0.73, 0.27, 0.24, 0.25, -0.3), elip(0.3, 0.64, 0.17, 0.18), elip(0.7, 0.64, 0.17, 0.18))],
    ["l", ou(circ(0.24, 0.25, 0.1), circ(0.76, 0.25, 0.1))],
    ["k", ret(0.45, 0.14, 0.55, 0.78)],
  ],
  pontos: [["k", 0.38, 0.03, "m"], ["k", 0.62, 0.03, "m"]],
  espelhar: true,
});
add("bichos", "abelha", "Abelhinha", {
  H: 0.85,
  camadas: [
    ["b", ou(elip(0.35, 0.22, 0.16, 0.2, -0.3), elip(0.62, 0.2, 0.16, 0.2, 0.3))],
    ["Y", elip(0.5, 0.56, 0.42, 0.27)],
    ["k", ou(e(elip(0.5, 0.56, 0.42, 0.27), ou(ret(0.4, 0, 0.5, 1), ret(0.62, 0, 0.72, 1))), poli([[0.9, 0.5], [1, 0.56], [0.9, 0.62]]))],
  ],
  pontos: [["k", 0.18, 0.5]],
  depois: (g) => { for (const row of g) for (let c = 0; c < row.length; c++) if (row[c] === "k") { const l = row[c - 1], rr = row[c + 1]; if (l === "." && rr === ".") row[c] = "."; } },
});

// Natureza e comidas
add("natureza", "flor", "Flor", {
  H: 1,
  camadas: [
    ["P", ou(...[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return circ(0.5 + 0.28 * Math.cos(a), 0.52 + 0.28 * Math.sin(a), 0.2); }))],
    ["Y", circ(0.5, 0.52, 0.14)],
  ],
  espelhar: true,
});
add("natureza", "cogumelo", "Cogumelo", {
  H: 0.95,
  camadas: [
    ["c", ret(0.32, 0.45, 0.68, 0.95)],
    ["R", e(elip(0.5, 0.5, 0.5, 0.46), ret(0, 0, 1, 0.5))],
    ["w", ou(circ(0.3, 0.3, 0.07), circ(0.68, 0.22, 0.08), circ(0.52, 0.4, 0.05))],
  ],
  pontos: [["w", 0.5, 0.12, "p"]],
});
add("natureza", "folha", "Folha", {
  H: 1,
  camadas: [
    ["G", elip(0.5, 0.48, 0.26, 0.5, Math.PI / 4)],
    ["D", ou(poli([[0.1, 0.94], [0.14, 0.98], [0.76, 0.22], [0.72, 0.2]]))],
  ],
});
add("natureza", "morango", "Morango", {
  H: 1.1,
  camadas: [
    ["R", ou(poli([[0.06, 0.38], [0.94, 0.38], [0.5, 1.08]]), circ(0.3, 0.42, 0.25), circ(0.7, 0.42, 0.25))],
    ["G", ou(poli([[0.2, 0.18], [0.5, 0.3], [0.8, 0.18], [0.65, 0.3], [0.5, 0.36], [0.35, 0.3]]), ret(0.46, 0.0, 0.54, 0.3))],
  ],
  pontos: [["Y", 0.3, 0.5], ["Y", 0.7, 0.5], ["Y", 0.5, 0.62], ["Y", 0.38, 0.78, "m"], ["Y", 0.62, 0.78, "m"], ["Y", 0.5, 0.92, "m"], ["Y", 0.18, 0.5, "m"], ["Y", 0.82, 0.5, "m"]],
});
add("natureza", "cereja", "Cerejas", {
  H: 1,
  camadas: [
    ["G", ou(poli([[0.22, 0.66], [0.32, 0.66], [0.6, 0.06], [0.5, 0.04]]), poli([[0.68, 0.66], [0.78, 0.66], [0.62, 0.05], [0.52, 0.05]]))],
    ["g", elip(0.72, 0.12, 0.17, 0.08, -0.4)],
    ["R", ou(circ(0.26, 0.76, 0.22), circ(0.74, 0.76, 0.22))],
  ],
  pontos: [["r", 0.2, 0.7, "m"], ["r", 0.68, 0.7, "m"]],
});
add("natureza", "abacate", "Abacate", {
  H: 1.25,
  camadas: [
    ["D", ou(elip(0.5, 0.82, 0.46, 0.42), elip(0.5, 0.4, 0.3, 0.36))],
    ["g", ou(elip(0.5, 0.82, 0.37, 0.33), elip(0.5, 0.42, 0.21, 0.28))],
    ["N", circ(0.5, 0.82, 0.18)],
  ],
  espelhar: true,
});
add("natureza", "sorvete", "Sorvete", {
  H: 1.45,
  camadas: [
    ["n", poli([[0.14, 0.62], [0.86, 0.62], [0.5, 1.45]])],
    ["P", ou(circ(0.5, 0.36, 0.34), elip(0.5, 0.6, 0.4, 0.1))],
  ],
  pontos: [["R", 0.5, 0.04, "m"], ["Y", 0.36, 0.3, "m"], ["B", 0.62, 0.4, "m"], ["G", 0.5, 0.24, "m"], ["N", 0.42, 0.85, "m"], ["N", 0.58, 0.85, "m"], ["N", 0.5, 1.05, "m"]],
});
add("natureza", "cafe", "Xícara de café", {
  H: 0.9,
  camadas: [
    ["s", ou(ret(0.36, 0.02, 0.42, 0.22), ret(0.56, 0.02, 0.62, 0.22))],
    ["B", ou(ret(0.08, 0.3, 0.78, 0.7), elip(0.43, 0.7, 0.35, 0.18), anel(0.8, 0.5, 0.06, 0.16))],
    ["N", ret(0.12, 0.3, 0.74, 0.38)],
    ["c", ret(0.02, 0.86, 0.98, 0.9)],
  ],
});
add("natureza", "melancia", "Melancia", {
  H: 0.55,
  camadas: [
    ["G", e(circ(0.5, 0.02, 0.5), ret(0, 0.02, 1, 1))],
    ["g", e(circ(0.5, 0.02, 0.44), ret(0, 0.02, 1, 1))],
    ["R", e(circ(0.5, 0.02, 0.4), ret(0, 0.02, 1, 1))],
  ],
  pontos: [["k", 0.3, 0.14], ["k", 0.7, 0.14], ["k", 0.5, 0.28], ["k", 0.4, 0.06, "m"], ["k", 0.6, 0.06, "m"]],
});
add("natureza", "cacto", "Cacto no vaso", {
  H: 1.35,
  camadas: [
    ["G", ou(elip(0.5, 0.45, 0.16, 0.45), elip(0.24, 0.5, 0.09, 0.17), elip(0.76, 0.38, 0.09, 0.17), ret(0.24, 0.6, 0.5, 0.68), ret(0.5, 0.5, 0.76, 0.58))],
    ["O", ou(poli([[0.2, 0.92], [0.8, 0.92], [0.72, 1.35], [0.28, 1.35]]), ret(0.14, 0.86, 0.86, 0.98))],
  ],
  pontos: [["P", 0.5, 0.02, "m"]],
});

// ---------- letras e números (fonte 5x7) ----------
const FONTE = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"], B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"], D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"], F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01111"], H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"], J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"], L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"], N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"], P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"], R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"], T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"], V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"], X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"], Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"], 1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"], 3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"], 5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"], 7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"], 9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
};
for (const ch of Object.keys(FONTE)) {
  const num = /\d/.test(ch);
  add(num ? "numeros" : "letras", (num ? "num-" : "letra-") + ch.toLowerCase(), (num ? "Número " : "Letra ") + ch, {
    feito: (W) => {
      const k = W === TAM.p ? 1 : 2, cor = "V";
      const out = [];
      for (const linha of FONTE[ch]) for (let a = 0; a < k; a++) { const row = []; for (const b of linha) for (let z = 0; z < k; z++) row.push(b === "1" ? cor : "."); out.push(row); }
      return out;
    },
  });
}

// ---------- monta tudo ----------
function grafico(g) {
  // 1 ponto de fundo em volta
  const W = g[0].length + 2, R = g.length + 2;
  const cel = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < W; c++) cel.push(r === 0 || c === 0 || r === R - 1 || c === W - 1 ? "." : g[r - 1][c - 1]);
  // paleta: fundo primeiro, depois as cores mais usadas (letras iguais = mesma linha)
  const cnt = {};
  for (const k of cel) { const key = k === "w" ? "." : k; cnt[key] = (cnt[key] || 0) + 1; }
  const ordem = Object.keys(cnt).sort((a, b) => (a === "." ? -1 : b === "." ? 1 : cnt[b] - cnt[a]));
  const idx = Object.fromEntries(ordem.map((k, i) => [k, i]));
  const s = cel.map((k) => idx[k === "w" ? "." : k].toString(36)).join("");
  return { cols: W, rows: R, pal: ordem.map((k) => C[k]), g: s };
}

const GRUPOS = [
  { id: "amor", nome: "Amor e símbolos" },
  { id: "bichos", nome: "Bichinhos" },
  { id: "natureza", nome: "Natureza e comidas" },
  { id: "letras", nome: "Letras" },
  { id: "numeros", nome: "Números" },
];
const itens = DES.map(({ grupo, id, nome, d }) => {
  const tamanhos = {};
  for (const [t, W] of Object.entries(TAM)) {
    const g = d.feito ? d.feito(W) : rasterizar(d, W);
    tamanhos[t] = grafico(g);
  }
  return { grupo, id, nome, tamanhos };
});
mkdirSync(join(RAIZ, "lib"), { recursive: true });
// só o tamanho médio vai para o app
const itensApp = itens.map((it) => ({ ...it, tamanhos: { m: it.tamanhos.m } }));
writeFileSync(join(RAIZ, "lib", "galeria.json"), JSON.stringify({ grupos: GRUPOS, itens: itensApp }));

// ---------- prévia em PNG (para conferir) ----------
function png(w, h, px) {
  const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; px.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
function folha(lista, t, nome) {
  const cw = t === "p" ? 9 : 6, ch = Math.round(cw * RATIO), por = 8, caixa = 24 * cw;
  const linhas = Math.ceil(lista.length / por), W = por * caixa, H = linhas * Math.round(caixa * 1.15);
  const px = Buffer.alloc(W * H * 3, 225);
  lista.forEach((it, i) => {
    const q = it.tamanhos[t], ox = (i % por) * caixa + 8, oy = Math.floor(i / por) * Math.round(caixa * 1.15) + 8;
    for (let r = 0; r < q.rows; r++) for (let c = 0; c < q.cols; c++) {
      const cor = q.pal[parseInt(q.g[r * q.cols + c], 36)];
      for (let y = 0; y < ch - 1; y++) for (let x = 0; x < cw - 1; x++) {
        const X = ox + c * cw + x, Y = oy + r * ch + y; if (X >= W || Y >= H) continue;
        const o = (Y * W + X) * 3; px[o] = cor[0]; px[o + 1] = cor[1]; px[o + 2] = cor[2];
      }
    }
  });
  writeFileSync(join(AQUI, nome), png(W, H, px));
}
const desenhos = itens.filter((i) => !["letras", "numeros"].includes(i.grupo));
folha(desenhos, "p", "preview-desenhos-p.png");
folha(desenhos, "m", "preview-desenhos-m.png");
folha(itens.filter((i) => ["letras", "numeros"].includes(i.grupo)), "p", "preview-letras-p.png");
console.log(itens.length, "desenhos,", itens.length * 2, "gráficos");
