import type { Categoria } from "./types";

// Mapa de cores (classes Tailwind) por categoria, para os badges.
export const CATEGORIA_BADGE: Record<Categoria, string> = {
  Música: "bg-mar/10 text-mar ring-1 ring-mar/20",
  Teatro: "bg-coral/10 text-coral ring-1 ring-coral/20",
  Exposição: "bg-turquesa/15 text-turquesa ring-1 ring-turquesa/30",
  "Feira/Artesanato": "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
  Cinema: "bg-violet-100 text-violet-700 ring-1 ring-violet-200",
  Outros: "bg-grafite/10 text-grafite ring-1 ring-grafite/20",
};

// Palavras-chave para inferir a categoria a partir do texto do evento.
const REGRAS: { categoria: Categoria; termos: string[] }[] = [
  {
    categoria: "Música",
    termos: [
      "show",
      "música",
      "musica",
      "musical",
      "banda",
      "concerto",
      "sertanejo",
      "samba",
      "pagode",
      "rock",
      "dj",
      "orquestra",
      "cantor",
      "cantora",
      "festival de música",
      "mpb",
    ],
  },
  {
    categoria: "Teatro",
    termos: [
      "teatro",
      "peça",
      "peca",
      "espetáculo",
      "espetaculo",
      "drama",
      "comédia",
      "comedia",
      "stand",
      "stand-up",
      "monólogo",
      "dança",
      "danca",
      "circo",
    ],
  },
  {
    categoria: "Exposição",
    termos: [
      "exposição",
      "exposicao",
      "mostra",
      "galeria",
      "arte visual",
      "pintura",
      "escultura",
      "fotografia",
      "vernissage",
      "museu",
    ],
  },
  {
    categoria: "Feira/Artesanato",
    termos: [
      "feira",
      "artesanato",
      "artesanal",
      "bazar",
      "gastronômic",
      "gastronomic",
      "mercado",
      "brechó",
      "brecho",
      "economia criativa",
    ],
  },
  {
    categoria: "Cinema",
    termos: [
      "cinema",
      "filme",
      "curta",
      "longa",
      "sessão",
      "sessao",
      "mostra de cinema",
      "documentário",
      "documentario",
      "audiovisual",
    ],
  },
];

// Infere a categoria a partir do título/descrição. Cai em "Outros".
export function inferirCategoria(...textos: (string | undefined)[]): Categoria {
  const alvo = textos.filter(Boolean).join(" ").toLowerCase();
  for (const regra of REGRAS) {
    if (regra.termos.some((t) => alvo.includes(t))) return regra.categoria;
  }
  return "Outros";
}
