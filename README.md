# Restaurante Fonte do Vale — site

Site do Restaurante Fonte do Vale, em Aljezur: https://fontedovale.pt

Site estático (Vite + React + TypeScript). Sem base de dados, sem login, sem servidor.
Português e inglês, ementa, galeria, pedido de reserva e contacto por email (Web3Forms).

Publicado no **Cloudflare Workers** (ficheiros estáticos): https://fontedovale.joao-tiago-abc.workers.dev/

## Correr localmente

Precisa de Node 22 ou superior.

```bash
# com o nvm do Herd (macOS):
export NVM_DIR="$HOME/Library/Application Support/Herd/config/nvm"; . "$NVM_DIR/nvm.sh"; nvm use 22

cp .env.example .env     # preencher as chaves (ver abaixo)
npm install
npm run dev              # http://localhost:5173
npm run build            # gera a pasta dist/
```

## Publicar

Cada push para `main` no GitHub (`jonymtfca/FonteDoValev2`) publica sozinho no Cloudflare:

- O Cloudflare corre `npm run build` e depois `npx wrangler deploy`.
- A configuração está em `wrangler.jsonc` (ficheiros servidos a partir de `./dist`) e `.nvmrc` (Node 22).
  O `name` em `wrangler.jsonc` tem de ser igual ao nome do projeto no Cloudflare (`fontedovale`).
- As variáveis `VITE_WEB3FORMS_KEY` (e `VITE_HCAPTCHA_SITEKEY`, se usar) têm de estar nas
  variáveis de **build** do Cloudflare, porque o Vite mete-as no código ao gerar o site.

Antes de fazer push, corre `npm run build` para confirmar que não há erros.
Nunca envies o `.env` para o GitHub.

### Domínio fontedovale.pt

Ainda por fazer: adicionar `fontedovale.pt` em "Custom domains" no Cloudflare e apontar o DNS.
Só desligar o servidor antigo (Vultr) depois de o domínio servir o site novo e de um pedido
de reserva de teste chegar ao email do restaurante.

## Formulários (Web3Forms)

1. Em https://web3forms.com criar uma access key com o email do restaurante.
2. Pôr em `.env` como `VITE_WEB3FORMS_KEY=...` (e nas variáveis de build do Cloudflare).
3. O hCaptcha é opcional: se definires `VITE_HCAPTCHA_SITEKEY`, o captcha aparece ao focar um formulário.
   A site key tem de estar autorizada para o domínio em uso.

Os dois formulários têm um honeypot: uma caixa escondida que só os bots marcam. Se vier marcada,
o formulário mostra "enviado" mas não manda nada.

Sem `VITE_WEB3FORMS_KEY` os formulários mostram uma mensagem de erro com o telefone.

## Onde mudar o quê

| O quê | Ficheiro |
| --- | --- |
| Ementa (nome, descrição, preço, PT e EN) | `src/data/menu.ts` |
| Telefone, email, morada, coordenadas, redes sociais | `src/data/site.ts` |
| Todos os textos do site (PT e EN) | `src/i18n.ts` |
| Fotos da galeria | `public/img/` e `src/data/images.ts` |
| Cores, letra e estilos | `src/index.css` |
| Favicon e ícone do iPhone | `public/favicon.svg`, `public/apple-touch-icon.png` |

Depois de mudar: `npm run build`, commit e push para `main`.

## Design

- Cores: cal `#F3F4EF`, ardósia `#1A2024`, verde-mar `#0F5F57`, limão `#F2D336`.
- Letra: Inter (auto-alojada, sem pedidos ao Google Fonts).
- Links sem sublinhado.

## Notas

- O estado "aberto agora" usa a hora de Lisboa; fecha à segunda-feira (a data da reserva também valida isso).
- O mapa só carrega o Google Maps depois de um clique (privacidade).
