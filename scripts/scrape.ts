/**
 * scripts/scrape.ts — Coleta a agenda cultural de Floripa de sites públicos.
 *
 * Boas práticas adotadas:
 *  - User-Agent identificando o projeto acadêmico.
 *  - timeout e try/catch POR FONTE (uma fonte que falha não derruba o build).
 *  - rate-limit (~1s entre requisições) e cada página é baixada UMA vez.
 *  - objetivo: AGREGAR e dar crédito + link para a fonte original (nunca copiar
 *    o conteúdo inteiro). Cada evento guarda a fonte e a URL original.
 *  - se o total raspado for < 6, completa com o seed para o site nunca ficar vazio.
 *
 * Rode com:  npm run scrape   (ou: tsx scripts/scrape.ts)
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import * as cheerio from "cheerio";

// --- Tipos (duplicados aqui para o script não depender do bundler do Next) ----
type Categoria =
  | "Música"
  | "Teatro"
  | "Exposição"
  | "Feira/Artesanato"
  | "Cinema"
  | "Outros";

type Evento = {
  id: string;
  titulo: string;
  dataTexto: string;
  dataISO?: string;
  local?: string;
  categoria: Categoria;
  imagem?: string;
  fonte: string;
  url: string;
};

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const OUT_FILE = path.join(DATA_DIR, "events.json");
const SEED_FILE = path.join(DATA_DIR, "seed-events.json");

const USER_AGENT = "CulturaConectaFloripa/1.0 (projeto academico)";
const TIMEOUT_MS = 12_000;
const RATE_LIMIT_MS = 1_000;
const MIN_EVENTOS = 6;

// ---------------------------------------------------------------------------
//  Helpers de data e categoria (versão standalone para o script)
// ---------------------------------------------------------------------------
const MESES: Record<string, number> = {
  jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6,
  jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12,
};

function isoOf(ano: number, mes: number, dia: number): string | undefined {
  if (mes < 1 || mes > 12 || dia < 1 || dia > 31) return undefined;
  return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

function parseDataISO(texto?: string, anoPadrao = new Date().getFullYear()): string | undefined {
  if (!texto) return undefined;
  const t = texto.trim().toLowerCase();
  const mIso = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (mIso) return isoOf(+mIso[1], +mIso[2], +mIso[3]);
  const mBarra = t.match(/(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/);
  if (mBarra) {
    let ano = mBarra[3] ? +mBarra[3] : anoPadrao;
    if (ano < 100) ano += 2000;
    return isoOf(ano, +mBarra[2], +mBarra[1]);
  }
  const mExt = t.match(/(\d{1,2})\s*(?:de\s+)?([a-zà-ú]{3,})\.?(?:\s*(?:de\s+)?(\d{4}))?/i);
  if (mExt) {
    const mes = MESES[mExt[2].slice(0, 3)];
    if (mes) return isoOf(mExt[3] ? +mExt[3] : anoPadrao, mes, +mExt[1]);
  }
  return undefined;
}

const REGRAS: { categoria: Categoria; termos: string[] }[] = [
  { categoria: "Música", termos: ["show", "música", "musica", "banda", "concerto", "samba", "pagode", "rock", "dj", "orquestra", "sarau", "mpb", "cantor"] },
  { categoria: "Teatro", termos: ["teatro", "peça", "peca", "espetáculo", "espetaculo", "comédia", "comedia", "stand", "dança", "danca", "circo"] },
  { categoria: "Exposição", termos: ["exposição", "exposicao", "mostra", "galeria", "pintura", "escultura", "fotografia", "vernissage", "museu", "arte"] },
  { categoria: "Feira/Artesanato", termos: ["feira", "artesanato", "artesanal", "bazar", "gastronômic", "gastronomic", "brechó", "brecho", "economia criativa"] },
  { categoria: "Cinema", termos: ["cinema", "filme", "curta", "longa", "sessão", "sessao", "documentário", "documentario", "audiovisual"] },
];

function inferirCategoria(...textos: (string | undefined)[]): Categoria {
  const alvo = textos.filter(Boolean).join(" ").toLowerCase();
  for (const r of REGRAS) if (r.termos.some((t) => alvo.includes(t))) return r.categoria;
  return "Outros";
}

function hashId(...partes: string[]): string {
  return createHash("sha1").update(partes.join("|").toLowerCase().trim()).digest("hex").slice(0, 12);
}

function limpar(s?: string | null): string {
  return (s ?? "").replace(/\s+/g, " ").trim();
}

function absolutizar(url: string | undefined, base: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url, base).toString();
  } catch {
    return undefined;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
//  Download de uma página (com timeout). Retorna null em qualquer falha.
// ---------------------------------------------------------------------------
async function baixar(url: string): Promise<string | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/xhtml+xml" },
      signal: ctrl.signal,
      redirect: "follow",
    });
    if (!res.ok) {
      console.warn(`  ! HTTP ${res.status} em ${url}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.warn(`  ! Falha ao baixar ${url}: ${(err as Error).message}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------------------
//  Parser genérico tolerante — varre cartões/artigos comuns de agendas.
//  Cada fonte tem sua função, mas todas reaproveitam esta heurística porque
//  a estrutura HTML dos sites varia com frequência. Campos ausentes => undefined.
// ---------------------------------------------------------------------------
function parseGenerico(html: string, fonte: string, baseUrl: string): Evento[] {
  const $ = cheerio.load(html);
  const eventos: Evento[] = [];
  const vistos = new Set<string>();

  const seletores = [
    "article",
    ".evento",
    ".event",
    ".card",
    ".agenda-item",
    ".programacao-item",
    "li.event",
    ".tribe-events-calendar-list__event",
  ];

  $(seletores.join(",")).each((_, el) => {
    const $el = $(el);

    const titulo = limpar(
      $el.find("h1, h2, h3, .title, .titulo, .entry-title, a").first().text(),
    );
    if (!titulo || titulo.length < 4) return;

    // link original
    let url =
      $el.find("a[href]").first().attr("href") ||
      $el.find("a").attr("href") ||
      baseUrl;
    url = absolutizar(url, baseUrl) || baseUrl;

    // imagem (src ou data-src / srcset)
    const $img = $el.find("img").first();
    const imgRaw =
      $img.attr("src") ||
      $img.attr("data-src") ||
      $img.attr("data-lazy-src") ||
      ($img.attr("srcset") || "").split(" ")[0] ||
      undefined;
    const imagem = absolutizar(imgRaw, baseUrl);

    // data: procura em <time>, atributos datetime, ou texto com cara de data
    const dataTexto =
      limpar($el.find("time").first().attr("datetime")) ||
      limpar($el.find("time, .data, .date, .tribe-event-date-start").first().text()) ||
      limpar(
        $el
          .find("*")
          .filter((_, e) => /\d{1,2}[\/\.\-]\d{1,2}|\d{1,2}\s+de\s+[a-zç]+/i.test($(e).text()))
          .first()
          .text(),
      );

    const local = limpar(
      $el.find(".local, .venue, .place, .endereco, .tribe-events-venue-details").first().text(),
    );

    const id = hashId(titulo, dataTexto || url);
    if (vistos.has(id)) return;
    vistos.add(id);

    eventos.push({
      id,
      titulo,
      dataTexto: dataTexto || "Data a confirmar",
      dataISO: parseDataISO(dataTexto),
      local: local || undefined,
      categoria: inferirCategoria(titulo, local),
      imagem,
      fonte,
      url,
    });
  });

  return eventos;
}

// --- Uma função por fonte (a heurística é comum, mas o ponto de entrada é por site) ---
const parseGuiaFloripa = (h: string, u: string) => parseGenerico(h, "Guia Floripa", u);
const parseVisiteFloripa = (h: string, u: string) => parseGenerico(h, "Visite Floripa", u);
const parseFloripaCom = (h: string, u: string) => parseGenerico(h, "Floripa.com", u);
const parseImagemDaIlha = (h: string, u: string) => parseGenerico(h, "Imagem da Ilha", u);
const parseConectaSC = (h: string, u: string) => parseGenerico(h, "Conecta SC", u);

type Fonte = { url: string; parse: (html: string, url: string) => Evento[] };

const FONTES: Fonte[] = [
  { url: "https://guiafloripa.com.br/agenda", parse: parseGuiaFloripa },
  { url: "https://visitefloripa.com.br/agenda/", parse: parseVisiteFloripa },
  { url: "https://floripa.com/eventos/", parse: parseFloripaCom },
  { url: "https://www.imagemdailha.com.br/agenda-cultural.html", parse: parseImagemDaIlha },
  { url: "https://conectasc.com.br/conecta-floripa/programacao-agenda-eventos-floripa/", parse: parseConectaSC },
];

// ---------------------------------------------------------------------------
//  Pipeline principal
// ---------------------------------------------------------------------------
function dedupar(eventos: Evento[]): Evento[] {
  const mapa = new Map<string, Evento>();
  for (const e of eventos) {
    const chave = hashId(e.titulo, e.dataTexto);
    if (!mapa.has(chave)) mapa.set(chave, e);
  }
  return [...mapa.values()];
}

function ordenar(eventos: Evento[]): Evento[] {
  return eventos.sort((a, b) => {
    if (a.dataISO && b.dataISO) return a.dataISO.localeCompare(b.dataISO);
    if (a.dataISO) return -1;
    if (b.dataISO) return 1;
    return a.titulo.localeCompare(b.titulo);
  });
}

function lerSeed(): Evento[] {
  try {
    return JSON.parse(fs.readFileSync(SEED_FILE, "utf-8")) as Evento[];
  } catch {
    return [];
  }
}

async function main() {
  console.log("🌊 CulturaConecta Floripa — coletando agenda cultural...\n");

  let coletados: Evento[] = [];

  for (let i = 0; i < FONTES.length; i++) {
    const { url, parse } = FONTES[i];
    console.log(`→ Fonte ${i + 1}/${FONTES.length}: ${url}`);
    try {
      const html = await baixar(url);
      if (html) {
        const evs = parse(html, url);
        console.log(`  ✓ ${evs.length} evento(s) extraído(s)`);
        coletados.push(...evs);
      }
    } catch (err) {
      // try/catch por fonte: uma falha não derruba o build
      console.warn(`  ! Erro inesperado na fonte: ${(err as Error).message}`);
    }
    if (i < FONTES.length - 1) await sleep(RATE_LIMIT_MS); // rate-limit ~1s
  }

  let finais = ordenar(dedupar(coletados));
  console.log(`\n📊 Total raspado (após dedupe): ${finais.length}`);

  // Fallback: nunca deixar o site vazio.
  if (finais.length < MIN_EVENTOS) {
    const seed = lerSeed();
    console.log(
      `⚠️  Menos de ${MIN_EVENTOS} eventos raspados — completando com ${seed.length} do seed.`,
    );
    finais = ordenar(dedupar([...finais, ...seed]));
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(finais, null, 2) + "\n", "utf-8");
  console.log(`\n✅ Gravado ${finais.length} evento(s) em data/events.json`);
}

main().catch((err) => {
  // Se o scrape falhar TOTALMENTE, ainda assim escreve o seed para o build seguir.
  console.error("Erro geral no scrape:", err);
  try {
    const seed = lerSeed();
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(OUT_FILE, JSON.stringify(ordenar(seed), null, 2) + "\n", "utf-8");
    console.log(`↩️  Usando seed (${seed.length} eventos) para o build não quebrar.`);
  } catch (e) {
    console.error("Não foi possível nem gravar o seed:", e);
  }
  // não dá process.exit(1): o build deve seguir com o seed
});
