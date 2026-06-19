/** @type {import('next').NextConfig} */
// O GitHub Pages serve o projeto em usuario.github.io/NOME-DO-REPO/, então os
// assets precisam do prefixo. O workflow preenche PAGES_BASE_PATH automaticamente
// com "/NOME-DO-REPO". Em dev/local, fica vazio e o site roda na raiz.
const basePath = process.env.PAGES_BASE_PATH || "";

module.exports = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  // Disponibiliza o basePath no client (usado para prefixar imagens locais).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};
