# 🌊 CulturaConecta Floripa

Portal **gratuito e responsivo** que reúne, em um só lugar, a vida cultural de
Florianópolis (SC): **agenda de eventos**, **diretório de espaços culturais** e
**galeria de imagens**.

É um site **100% front-end e estático** (Next.js com `output: "export"`), sem
backend nem banco de dados, pronto para publicação gratuita no **GitHub Pages**
ou na **Vercel**. Os eventos da agenda são coletados por **web scraping** de
sites públicos de cultura da cidade, em tempo de _build_, e salvos em um JSON
local — sempre com **crédito e link para a fonte original**.

> Projeto de extensão universitária — difusão cultural · ODS 4, 9 e 11.

---

## 🧱 Stack

- [Next.js 14](https://nextjs.org/) (App Router) + **TypeScript**
- [Tailwind CSS](https://tailwindcss.com/) (paleta praiana custom)
- [cheerio](https://cheerio.js.org/) + `fetch` nativo para o scraping
- [lucide-react](https://lucide.dev/) (ícones) · [qrcode.react](https://github.com/zpao/qrcode.react) (QR Code)
- Node 18+ (usa `fetch` global) — testado no Node 20+

---

## 🚀 Como rodar em desenvolvimento

```bash
npm install        # instala as dependências
npm run scrape     # (opcional na 1ª vez) gera data/events.json
npm run dev        # sobe o site em http://localhost:3000
```

Abra <http://localhost:3000>. As 6 páginas (`/`, `/agenda`, `/espacos`,
`/galeria`, `/sobre`, `/contato`) funcionam sem nenhum servidor de backend.

> Se você não rodar o `scrape`, o site já funciona usando os dados de
> **fallback** (`data/seed-events.json`) — nunca fica vazio.

---

## 🔄 Como atualizar a agenda (re-scraping)

```bash
npm run scrape
```

Esse comando:

1. Baixa cada fonte pública (com `User-Agent` próprio, _timeout_ e
   `try/catch` por fonte — uma fonte que falha **não** derruba o processo).
2. Extrai título, data, local, categoria (inferida), imagem e link original.
3. **Deduplica**, ordena por data e grava em `data/events.json`.
4. Se vier menos de 6 eventos, **completa com o seed** automaticamente.

O `npm run build` já roda o scrape antes do build:

```jsonc
"build": "tsx scripts/scrape.ts && next build"
```

### Fontes utilizadas

A agenda é **agregada** (nunca copiada na íntegra) destas fontes públicas, com
crédito e link em cada card:

- Guia Floripa · Visite Floripa · Floripa.com · Imagem da Ilha · Conecta SC

Boas práticas: respeito ao `robots.txt`/Termos de cada site, _rate-limit_ de
~1s entre requisições e download único por _build_.

---

## 🏗️ Build estático

```bash
npm run build
```

Gera a pasta **`out/`** com o site estático completo, pronta para qualquer
hospedagem gratuita. Para testar o resultado localmente:

```bash
npx serve out
```

---

## 🌐 Publicação no GitHub Pages (passo a passo)

O deploy é **automático** via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) a cada `push`
na branch `main`. Para um usuário leigo:

1. **Crie um repositório novo** no GitHub (ex.: `culturaconecta-floripa`).
2. No terminal, dentro da pasta do projeto, rode:

   ```bash
   git init
   git add .
   git commit -m "primeiro commit"
   git branch -M main
   git remote add origin <URL-do-seu-repo>
   git push -u origin main
   ```

3. No GitHub, vá em **Settings → Pages → Build and deployment → Source:
   _GitHub Actions_**.
4. Abra a aba **Actions** e aguarde o workflow terminar. Ao final, o site fica em:

   ```
   https://SEU-USUARIO.github.io/NOME-DO-REPO/
   ```

5. **Atualize o QR Code:** copie essa URL final e cole em `SITE_URL` no arquivo
   [`lib/config.ts`](lib/config.ts). Faça `git commit` + `git push` de novo —
   o QR Code da página **Sobre** passará a apontar para o endereço certo.

### Por que o `basePath` dinâmico?

O GitHub Pages serve o projeto em `usuario.github.io/NOME-DO-REPO/`, então os
assets precisam desse prefixo. O workflow preenche a variável
`PAGES_BASE_PATH=/NOME-DO-REPO` automaticamente (a partir do nome do repo) e o
[`next.config.js`](next.config.js) aplica em `basePath`/`assetPrefix`. Em
desenvolvimento local fica vazio e o site roda na raiz. O `touch out/.nojekyll`
no workflow impede o Jekyll de ignorar a pasta `_next` (evita erro 404 dos
assets).

> Alternativa: o mesmo `out/` pode ser publicado na **Vercel** ou **Netlify**
> arrastando a pasta, sem precisar de `basePath`.

---

## 📁 Estrutura

```
culturaconecta-floripa/
├─ app/                  # páginas (App Router): home, agenda, espacos, galeria, sobre, contato
├─ components/           # Navbar, Footer, EventCard, SpaceCard, AgendaClient, GalleryClient, QRBlock, ContactForm, HomeSearch
├─ data/                 # events.json (gerado), seed-events.json, espacos.json
├─ lib/                  # tipos, config (SITE_URL), helpers de data e categoria, leitura dos JSONs
├─ scripts/scrape.ts     # web scraping (uma função por fonte + normalização + dedupe + fallback)
├─ .github/workflows/    # deploy.yml (GitHub Pages)
├─ next.config.js        # output: export + basePath dinâmico
└─ tailwind.config.ts    # paleta e fontes
```

---

## ♿ Acessibilidade & responsividade

- **Mobile-first** (testado a partir de 360px); navbar vira menu hambúrguer.
- Contraste adequado, `alt` em todas as imagens, foco visível e navegação por
  teclado no _lightbox_ da galeria (← → e `Esc`).
- Link "Pular para o conteúdo" para leitores de tela.

---

Feito com 💙 em Floripa.
