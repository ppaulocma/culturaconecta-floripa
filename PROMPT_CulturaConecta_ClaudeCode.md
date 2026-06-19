# Prompt para o Claude Code — CulturaConecta Floripa

> Cole **todo o bloco abaixo** (da linha "Você vai construir..." até o fim) como a primeira mensagem em um diretório vazio no Claude Code.

---

Você vai construir um site chamado **CulturaConecta Floripa**: um portal gratuito e responsivo que reúne, em um único lugar, informações culturais de Florianópolis (SC) — agenda de eventos, diretório de espaços culturais e galeria de imagens. O projeto é **front-end apenas** (sem backend nem banco de dados), simples mas com visual bonito e profissional, e deve poder ser publicado em hospedagem estática gratuita (GitHub Pages / Vercel). Os dados da agenda vêm de **web scraping** de sites públicos de cultura da cidade, executado em tempo de build e salvo em um arquivo JSON local.

Implemente tudo de ponta a ponta, sem me pedir confirmações intermediárias, e ao final me diga como rodar e publicar.

## 1. Stack obrigatória
- **Next.js** (App Router) com **TypeScript**
- **Tailwind CSS** para estilo
- **cheerio** + **fetch** nativo para o scraping (script Node)
- **lucide-react** para ícones
- **qrcode.react** para gerar QR Codes
- Configurar `next.config.js` com `output: "export"` (site 100% estático), `images: { unoptimized: true }`, `trailingSlash: true` e `basePath`/`assetPrefix` dinâmicos via variável de ambiente `PAGES_BASE_PATH` (necessário para o GitHub Pages — ver seção 10)
- Node 18+ (use `fetch` global)

## 2. Páginas / rotas (App Router)
1. **`/` (Home)** — hero com nome do projeto, subtítulo, busca rápida e um campo/botão de filtro; seções "Próximos eventos" (4–6 cards) e "Espaços culturais em destaque". Mobile-first.
2. **`/agenda`** — lista completa de eventos lida do JSON. Filtro por **categoria** (Música, Teatro, Exposição, Feira/Artesanato, Cinema, Outros) e busca por texto. Cada evento é um card com: título, data, local, categoria (badge), imagem e link "Saiba mais" (para a fonte original).
3. **`/espacos`** — diretório de espaços culturais de Floripa (cards com nome, tipo, endereço, breve descrição e link no Google Maps). Pode usar uma lista fixa (seed) — ver seção 5.
4. **`/galeria`** — grid responsivo de imagens (pode usar as imagens dos eventos e/ou imagens livres do Unsplash via URL). Lightbox simples ao clicar (pode ser CSS/estado, sem libs pesadas).
5. **`/sobre`** — texto explicando o projeto, sua finalidade (difusão cultural), os ODS atendidos (ODS 4, 9 e 11) e um bloco de **QR Code** que aponta para a URL do site, com legenda "Aponte a câmera para acessar o CulturaConecta Floripa" (para uso em material impresso).
6. **`/contato`** — formulário simples (nome, e-mail, mensagem) **somente front** (sem envio real; ao submeter, mostra um toast/alerta "Mensagem registrada — em breve entraremos em contato"). Inclua também um botão "Cadastrar meu evento" que abre o mesmo formulário pré-preenchido.

Navbar fixa no topo com links para todas as páginas + logo textual "CulturaConecta Floripa". Footer com créditos, ano, e a frase "Projeto de extensão universitária — difusão cultural".

## 3. Camada de dados + scraping
- Crie a pasta `scripts/` com `scrape.ts` (rode com `tsx` ou compile com ts-node).
- O script deve:
  1. Fazer fetch de cada fonte da seção 4, com header `User-Agent: "CulturaConectaFloripa/1.0 (projeto academico)"`, **timeout** e **try/catch por fonte** (uma fonte que falha não pode derrubar o build).
  2. Usar **cheerio** para extrair de cada página: título, data (texto bruto + tentativa de normalizar para ISO), local, categoria (inferida por palavras-chave), URL original e imagem quando houver.
  3. **Normalizar** todos os eventos para um tipo único:
     ```ts
     type Evento = {
       id: string;          // hash do titulo+data
       titulo: string;
       dataTexto: string;   // como veio do site
       dataISO?: string;    // quando der pra parsear
       local?: string;
       categoria: "Música" | "Teatro" | "Exposição" | "Feira/Artesanato" | "Cinema" | "Outros";
       imagem?: string;
       fonte: string;       // nome do site
       url: string;         // link original
     };
     ```
  4. **Deduplicar** por título+data, ordenar por data e gravar em `data/events.json`.
  5. Se o total raspado for menor que 6 itens (sites mudaram de estrutura/bloquearam), **completar com os dados de fallback** (`data/seed-events.json`) para o site nunca ficar vazio.
- Crie **`data/seed-events.json`** com 8–10 eventos culturais plausíveis de Floripa (shows no CIC, exposições no MASC, feiras de artesanato na Lagoa/Largo da Alfândega, teatro no TAC, cinema no CIC etc.) — para o site funcionar mesmo offline e na primeira execução.
- As páginas leem o JSON **estaticamente** (import direto ou leitura de arquivo em Server Component). Nada de chamadas de rede no client.
- Adicione um `npm run scrape` que regenera o JSON, e faça o `build` rodar o scrape antes: `"build": "tsx scripts/scrape.ts && next build"`. Se o scrape falhar totalmente, o build deve seguir usando o seed.

### Boas práticas obrigatórias no scraping
- Respeitar `robots.txt` e os Termos de cada site; o objetivo é **agregar e dar crédito + link** para a fonte original (nunca copiar o conteúdo inteiro).
- Rate-limit: aguardar ~1s entre requisições; baixar cada página **uma vez** por build.
- Em todo card de evento, exibir "Fonte: <nome>" com link para a página original.

## 4. Fontes de scraping (reais — verifique a estrutura HTML de cada uma e escreva os seletores)
Tente estas, em ordem; ignore as que bloquearem/mudarem e siga para a próxima:
1. `https://guiafloripa.com.br/agenda`
2. `https://visitefloripa.com.br/agenda/`
3. `https://floripa.com/eventos/`
4. `https://www.imagemdailha.com.br/agenda-cultural.html`
5. `https://conectasc.com.br/conecta-floripa/programacao-agenda-eventos-floripa/`

> Observação: a estrutura HTML pode variar. Inspecione o HTML retornado, escreva seletores cheerio específicos por fonte (cada uma terá sua função `parseGuiaFloripa($)`, `parseVisiteFloripa($)` etc.), e seja tolerante a campos ausentes. Sempre que não conseguir um campo, deixe `undefined` em vez de quebrar.

## 5. Espaços culturais (seed fixo para `/espacos`)
Crie `data/espacos.json` com ~8 locais reais de Florianópolis, por exemplo: CIC – Centro Integrado de Cultura; Teatro Álvaro de Carvalho (TAC); MASC – Museu de Arte de Santa Catarina; Museu Histórico de Santa Catarina (Palácio Cruz e Sousa); Mercado Público; Casa da Memória; Fundação Cultural Badesc; Largo da Alfândega. Cada um com: nome, tipo, bairro/endereço, breve descrição (1 linha) e link de busca no Google Maps (`https://www.google.com/maps/search/?api=1&query=<nome+endereco>`).

## 6. Identidade visual (capriche, mas mantenha simples)
- Clima: praiano/cultural de Floripa — leve, claro, acolhedor.
- Paleta sugerida: azul-mar `#1B6CA8`, turquesa `#2EC4B6`, areia `#F6F1E7`, grafite `#22333B`, destaque coral `#FF6B5C`. Defina como variáveis no Tailwind config.
- Tipografia: títulos em **Poppins** (ou similar via `next/font`), corpo em **Inter**.
- Layout em **cards** com cantos arredondados (rounded-2xl), sombra suave, hover sutil. Badges coloridos por categoria.
- **Mobile-first** de verdade: testar em 360px. Navbar vira menu hambúrguer no mobile.
- Acessibilidade básica: contraste ok, `alt` nas imagens, foco visível, navegação por teclado no lightbox.

## 7. Estrutura de arquivos esperada
```
culturaconecta-floripa/
├─ app/
│  ├─ layout.tsx          (navbar + footer + fonts)
│  ├─ page.tsx            (home)
│  ├─ agenda/page.tsx
│  ├─ espacos/page.tsx
│  ├─ galeria/page.tsx
│  ├─ sobre/page.tsx
│  └─ contato/page.tsx
├─ components/            (Navbar, Footer, EventCard, SpaceCard, Filter, QRBlock, ContactForm, Lightbox …)
├─ data/                  (events.json, seed-events.json, espacos.json)
├─ scripts/scrape.ts
├─ lib/                   (tipos, helpers de data/categoria)
├─ next.config.js
├─ tailwind.config.ts
└─ package.json
```

## 8. Passo a passo que você (Claude Code) deve seguir
1. Inicializar o projeto Next.js + TS + Tailwind e instalar dependências (`cheerio`, `lucide-react`, `qrcode.react`, `tsx`).
2. Configurar `next.config.js` (export estático) e o Tailwind (paleta + fontes).
3. Criar os tipos e os helpers em `lib/`.
4. Criar os seeds (`seed-events.json`, `espacos.json`).
5. Escrever `scripts/scrape.ts` com uma função por fonte, normalização, dedupe e fallback; rodar uma vez para gerar `data/events.json`.
6. Construir os componentes e todas as páginas, lendo os JSONs.
7. Garantir responsividade (testar mentalmente 360px e desktop) e o lightbox da galeria.
8. Implementar o bloco de QR Code na página `/sobre`.
9. Rodar `npm run build` e corrigir qualquer erro de build/export até passar limpo.
10. Configurar a **publicação no GitHub Pages** conforme a seção 10 (workflow do GitHub Actions + `.nojekyll` + `basePath` dinâmico).
11. Ao final, escrever um `README.md` curto com: como rodar em dev (`npm run dev`), como atualizar a agenda (`npm run scrape`), e o passo a passo de publicação no GitHub Pages (seção 10).

## 9. Critérios de aceite (tem que bater com isto)
- `npm run dev` sobe sem erros e todas as 6 páginas funcionam.
- A agenda mostra eventos (raspados ou, no mínimo, do seed) com filtro por categoria e busca funcionando.
- Diretório de espaços e galeria renderizam corretamente.
- QR Code aparece na página Sobre e aponta para a URL do site (deixe uma constante `SITE_URL` fácil de editar).
- Visual responsivo e agradável no mobile e no desktop.
- `npm run build` gera a pasta estática (`out/`) sem erros, pronta para hospedagem gratuita.
- Cada evento exibe a fonte com link para o site original.
- Existe o workflow `.github/workflows/deploy.yml` configurado e o site publica corretamente no GitHub Pages (assets carregando, sem erro 404 de `_next`).

## 10. Publicação no GitHub Pages (faça também)
O site é estático, então publique de graça no GitHub Pages usando GitHub Actions. Implemente exatamente isto:

**a) `next.config.js` com basePath dinâmico** (o GitHub Pages serve o projeto em `usuario.github.io/NOME-DO-REPO/`, então os assets precisam do prefixo):
```js
/** @type {import('next').NextConfig} */
const basePath = process.env.PAGES_BASE_PATH || "";
module.exports = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
};
```

**b) Workflow `.github/workflows/deploy.yml`** (build + deploy automático a cada push na `main`; o `basePath` é preenchido automaticamente com o nome do repositório):
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - name: Build (com basePath do repo)
        env:
          PAGES_BASE_PATH: /${{ github.event.repository.name }}
        run: npm run build
      - name: Desativar Jekyll (preserva a pasta _next)
        run: touch out/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

**c)** Garanta que **todos os links internos e caminhos de imagem usem o `basePath`** (use o componente `<Link>` do Next e `next/image` ou caminhos relativos; nunca caminhos absolutos do tipo `/img/...` sem prefixo, senão quebra no Pages).

**d) Constante `SITE_URL`** (usada no QR Code): deixe em `lib/config.ts` como `export const SITE_URL = "https://SEU-USUARIO.github.io/NOME-DO-REPO/";` e deixe um comentário grande mandando o usuário trocar pelo endereço real depois do primeiro deploy.

**e)** No `README.md`, escreva o passo a passo para o usuário leigo:
1. Criar um repositório novo no GitHub (ex.: `culturaconecta-floripa`).
2. Rodar os comandos: `git init`, `git add .`, `git commit -m "primeiro commit"`, `git branch -M main`, `git remote add origin <URL-do-repo>`, `git push -u origin main`.
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Aguardar o workflow rodar (aba **Actions**); ao terminar, o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
5. Copiar essa URL final e colá-la em `SITE_URL` (`lib/config.ts`), commitar e dar push de novo para o QR Code apontar para o endereço certo.

Comece agora pela inicialização do projeto e siga o passo a passo (seções 8 e 10) até o build passar e o deploy no GitHub Pages estar configurado.
