import fs from "node:fs";
import path from "node:path";
import type { Espaco, Evento } from "./types";
import { porData } from "./datas";

// Leitura ESTÁTICA dos JSONs (em Server Components / tempo de build).
// Nada de chamadas de rede no client. Tudo é resolvido no build.

const DATA_DIR = path.join(process.cwd(), "data");

function lerJSON<T>(arquivo: string): T | null {
  try {
    const raw = fs.readFileSync(path.join(DATA_DIR, arquivo), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/** Lê os eventos (events.json gerado pelo scrape; se faltar, usa o seed). */
export function getEventos(): Evento[] {
  const eventos =
    lerJSON<Evento[]>("events.json") ??
    lerJSON<Evento[]>("seed-events.json") ??
    [];
  return [...eventos].sort(porData);
}

/** Próximos N eventos (com dataISO no futuro primeiro; depois preenche o resto). */
export function getProximosEventos(n = 6): Evento[] {
  const hoje = new Date().toISOString().slice(0, 10);
  const todos = getEventos();
  const futuros = todos.filter((e) => e.dataISO && e.dataISO >= hoje);
  const base = futuros.length >= n ? futuros : todos;
  return base.slice(0, n);
}

/** Lê o diretório de espaços culturais (seed fixo). */
export function getEspacos(): Espaco[] {
  return lerJSON<Espaco[]>("espacos.json") ?? [];
}

/** Reúne imagens dos eventos para a galeria (apenas as que existem). */
export function getImagensEventos(): { src: string; legenda: string }[] {
  return getEventos()
    .filter((e) => !!e.imagem)
    .map((e) => ({ src: e.imagem as string, legenda: e.titulo }));
}
