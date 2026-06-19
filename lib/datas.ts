// Helpers de data — parsing tolerante de texto em PT-BR para ISO e formatação.

const MESES: Record<string, number> = {
  jan: 1, janeiro: 1,
  fev: 2, fevereiro: 2,
  mar: 3, março: 3, marco: 3,
  abr: 4, abril: 4,
  mai: 5, maio: 5,
  jun: 6, junho: 6,
  jul: 7, julho: 7,
  ago: 8, agosto: 8,
  set: 9, setembro: 9,
  out: 10, outubro: 10,
  nov: 11, novembro: 11,
  dez: 12, dezembro: 12,
};

function iso(ano: number, mes: number, dia: number): string | undefined {
  if (mes < 1 || mes > 12 || dia < 1 || dia > 31) return undefined;
  const mm = String(mes).padStart(2, "0");
  const dd = String(dia).padStart(2, "0");
  return `${ano}-${mm}-${dd}`;
}

/**
 * Tenta normalizar um texto de data em PT-BR para "YYYY-MM-DD".
 * Aceita formatos comuns: "12/07/2025", "12-07-2025", "2025-07-12",
 * "12 de julho de 2025", "12 jul", "12 de julho". Retorna undefined se não der.
 */
export function parseDataISO(
  texto: string | undefined,
  anoPadrao = new Date().getFullYear(),
): string | undefined {
  if (!texto) return undefined;
  const t = texto.trim().toLowerCase();

  // ISO já pronto: 2025-07-12
  const mIso = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (mIso) return iso(+mIso[1], +mIso[2], +mIso[3]);

  // dd/mm/yyyy ou dd/mm/yy ou dd/mm
  const mBarra = t.match(/(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?/);
  if (mBarra) {
    let ano = mBarra[3] ? +mBarra[3] : anoPadrao;
    if (ano < 100) ano += 2000;
    return iso(ano, +mBarra[2], +mBarra[1]);
  }

  // "12 de julho de 2025" / "12 de julho" / "12 jul"
  const mExt = t.match(
    /(\d{1,2})\s*(?:de\s+)?([a-zà-ú]{3,})\.?(?:\s*(?:de\s+)?(\d{4}))?/i,
  );
  if (mExt) {
    const mes = MESES[mExt[2].slice(0, 3)] ?? MESES[mExt[2]];
    if (mes) {
      const ano = mExt[3] ? +mExt[3] : anoPadrao;
      return iso(ano, mes, +mExt[1]);
    }
  }

  return undefined;
}

const FMT = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "long",
  timeZone: "UTC",
});

/** Formata uma data ISO para exibição amigável; cai no texto bruto se não houver ISO. */
export function formatarData(dataISO?: string, fallback = ""): string {
  if (!dataISO) return fallback;
  const d = new Date(`${dataISO}T00:00:00Z`);
  if (isNaN(d.getTime())) return fallback;
  const s = FMT.format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Ordena eventos por dataISO (sem data vai pro fim). */
export function porData<T extends { dataISO?: string }>(a: T, b: T): number {
  if (a.dataISO && b.dataISO) return a.dataISO.localeCompare(b.dataISO);
  if (a.dataISO) return -1;
  if (b.dataISO) return 1;
  return 0;
}
