# Restaurante Fonte do Vale — site

Site estático (Vite + React + TypeScript). Sem base de dados, sem login, sem servidor.
Português e inglês, ementa, galeria, pedido de reserva e contacto por email (Web3Forms).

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

## Formulários (Web3Forms)

1. Em https://web3forms.com criar uma access key com o email do restaurante.
2. Pôr em `.env` como `VITE_WEB3FORMS_KEY=...` (e nas variáveis de ambiente do alojamento).
3. hCaptcha é opcional: se definir `VITE_HCAPTCHA_SITEKEY`, o captcha aparece ao focar um formulário.
   A site key tem de estar autorizada para o domínio (fontedovale.pt). Sem ela, só actua o honeypot.

Sem `VITE_WEB3FORMS_KEY` os formulários mostram uma mensagem de erro com o telefone.

## Editar a ementa

Tudo em `src/data/menu.ts` (nome, descrição, preço, em PT e EN). Guardar, `npm run build`, publicar.
Contactos, horário e morada: `src/data/site.ts`. Textos: `src/i18n.ts`. Fotos: `public/img/`.

## Publicar (gratuito)

Recomendado: **Cloudflare Pages** ou **Netlify** (permitem uso comercial no plano grátis).
O Vercel Hobby é só para uso não comercial, por isso não o use para um restaurante.

- Ligar o repositório GitHub
- Build command: `npm run build`; output: `dist`; Node 22
- Variáveis de ambiente: `VITE_WEB3FORMS_KEY` (e `VITE_HCAPTCHA_SITEKEY` se usar)
- Domínio: adicionar fontedovale.pt no painel e apontar o DNS como indicado

Só desligue o Vultr depois de o novo site estar no ar e de um pedido de reserva de teste chegar ao email.
Não envie `.env` para o GitHub.

## Notas

- Estado "aberto agora" calculado na hora de Lisboa; fecha à segunda-feira (a data da reserva também valida isso).
- O mapa só carrega o Google após clique (privacidade).
