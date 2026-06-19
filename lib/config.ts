// ============================================================================
//  >>>  TROQUE ESTA URL DEPOIS DO PRIMEIRO DEPLOY  <<<
//
//  Esta constante é usada para gerar o QR Code da página /sobre.
//  Após publicar no GitHub Pages, o site fica em:
//      https://SEU-USUARIO.github.io/NOME-DO-REPO/
//  Copie esse endereço final e cole aqui, depois faça commit + push de novo
//  para o QR Code apontar para o lugar certo.
// ============================================================================
export const SITE_URL = "https://SEU-USUARIO.github.io/culturaconecta-floripa/";

// basePath injetado pelo next.config.js (vazio em dev, "/NOME-DO-REPO" no Pages).
// Use para prefixar caminhos de imagens locais em /public.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Prefixa um caminho local (ex.: "/img/foo.jpg") com o basePath do deploy.
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path; // URL absoluta: não mexe
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const SITE_NAME = "CulturaConecta Floripa";
export const SITE_TAGLINE = "Toda a cultura de Florianópolis em um só lugar";
