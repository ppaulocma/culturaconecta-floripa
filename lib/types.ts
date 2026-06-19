// Tipos compartilhados entre o scraper, os seeds e as páginas.

export const CATEGORIAS = [
  "Música",
  "Teatro",
  "Exposição",
  "Feira/Artesanato",
  "Cinema",
  "Outros",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export type Evento = {
  id: string; // hash do titulo+data
  titulo: string;
  dataTexto: string; // como veio do site
  dataISO?: string; // quando der pra parsear
  local?: string;
  categoria: Categoria;
  imagem?: string;
  fonte: string; // nome do site
  url: string; // link original
};

export type Espaco = {
  id: string;
  nome: string;
  tipo: string;
  endereco: string; // bairro / endereço
  descricao: string; // 1 linha
  mapsUrl: string; // link de busca no Google Maps
};
