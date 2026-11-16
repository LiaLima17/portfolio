# Lilly — Portfólio

Portfólio pessoal em Next.js (App Router) + Tailwind CSS, com fundo espacial interativo em Canvas.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Requer Node.js 18.18 ou superior.

## Deploy na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Next.js sozinha. Clique em **Deploy**.

## O que editar

| O quê | Onde |
| --- | --- |
| Nome, frases do hero, redes, destino do formulário, seções do menu | `src/lib/site.ts` |
| Projetos, status, prints, tags e links (GitHub / ao vivo) | `src/data/projects.ts` |
| Skills (constelações) | `src/data/skills.ts` |
| E-sports: serviços e galeria de artes | `src/data/esports.ts` |
| O que a Stella sabe e como ela fala | `src/lib/stella-knowledge.ts` |
| Texto do "Sobre mim" | `src/components/About.tsx` |
| Cores globais, vidro (`.glass`) e botão neon | `src/app/globals.css` |
| Fundo espacial (estrelas, buraco negro, meteoros) | `src/components/SpaceBackground.tsx` |

### Links dos projetos

Em `src/data/projects.ts`, cada projeto tem:

- `status`: `"concluida"`, `"em-orbita"` ou `"em-construcao"` (vira o selo colorido do card).
- `image`: print ou capa. Coloque o arquivo em `public/projetos/` e escreva o caminho, por exemplo `"/projetos/stellaris.png"`.
- `github` e `live`: enquanto estiverem vazios, os botões simplesmente não aparecem.

### Galeria de e-sports

Coloque as artes em `public/esports/` e cadastre cada uma em `src/data/esports.ts`. Com a lista vazia, a galeria fica escondida e a seção mostra só o texto e os serviços.

### Redes no rodapé

Em `src/lib/site.ts`, preencha `socials.github` e `socials.linkedin`. Só aparecem as que estiverem preenchidas.

## Camada de jogo e controles do céu

- **Barra de XP** no topo, que enche conforme a página é rolada, e avisos de "setor descoberto" (`MissionHud.tsx`).
- **Minimapa** lateral em telas bem largas, mostrando a seção atual.
- **Easter egg:** digite ↑ ↑ ↓ ↓ ← → ← → B A para ativar o salto no hiperespaço.
- **Modo observatório** (botão do olho, canto inferior esquerdo): esconde o conteúdo e deixa só o céu. Esc volta.
- **Tema da nebulosa** (botão da paleta): alterna o fundo entre azul, rosa e verde. As cores ficam em `NEBULAS`, no `SpaceBackground.tsx`.
- **Dobra espacial:** as estrelas viram riscos quando a página rola rápido.

## Observatório (NASA e Lua)

A seção "Observatório" mostra a foto astronômica do dia da NASA e a fase da Lua de hoje.

- A foto vem da API pública da NASA e é renovada a cada 6 horas. Crie uma chave gratuita em https://api.nasa.gov e coloque em `NASA_API_KEY` (no `.env.local` e na Vercel). Sem ela o site usa a chave de demonstração, que tem limite baixo e pode falhar.
- Se a NASA não responder, a foto não aparece e a seção mostra só a Lua.
- Título e descrição da foto vêm em inglês, direto da NASA.
- A fase da Lua é calculada no navegador e é aproximada.

## Stella (assistente de IA)

O orbe no canto da tela abre o chat da Stella. Ela responde sobre você, leva o visitante até as seções e monta um resumo de pedido de orçamento.

1. Crie uma chave de API gratuita em https://console.groq.com.
2. Copie `.env.example` para `.env.local` e preencha `STELLA_API_KEY`.
3. Na Vercel, cadastre a mesma variável em **Settings → Environment Variables** e faça um novo deploy.

Sem a chave, o chat abre mas responde que os sistemas não foram ligados.

- A chave fica só no servidor (`src/app/api/stella/route.ts`), nunca no navegador.
- O que ela sabe é montado a partir de `src/data/*` e `src/lib/site.ts`, então editar esses arquivos já atualiza a Stella.
- Para trocar de modelo ou de provedor, use `STELLA_MODEL` e `STELLA_API_URL` (qualquer API compatível com o formato "chat completions" da OpenAI).
- Há um limite de 15 mensagens por visitante a cada 10 minutos, para proteger a cota gratuita. É uma proteção simples, em memória.

### Formulário de orçamento

Em `src/lib/site.ts`, no bloco `contact`:

- `whatsapp: "5511999999999"` → o envio abre o WhatsApp com a mensagem pronta.
- `email: "voce@exemplo.com"` → o envio abre o aplicativo de e-mail.
- Ambos vazios (padrão) → a mensagem é copiada e o visitante é levado à DM do Instagram.

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx            # fonte Space Grotesk + metadados
│  ├─ page.tsx              # composição das seções
│  ├─ opengraph-image.tsx   # capa do link ao compartilhar
│  ├─ api/stella/route.ts   # servidor da Stella
│  └─ globals.css
├─ components/
│  ├─ SpaceBackground.tsx
│  ├─ Header.tsx
│  ├─ Hero.tsx
│  ├─ About.tsx
│  ├─ Skills.tsx
│  ├─ Projects.tsx · ProjectCard.tsx
│  ├─ Esports.tsx
│  ├─ Cosmos.tsx · MoonToday.tsx
│  ├─ Contact.tsx
│  ├─ Stella.tsx
│  ├─ MissionHud.tsx · SpaceControls.tsx
│  ├─ MobileMenu.tsx · Telemetry.tsx
│  ├─ QuoteProvider.tsx · QuoteModal.tsx · QuoteButton.tsx
│  ├─ SectionHeading.tsx
│  └─ Footer.tsx
├─ data/projects.ts · skills.ts · esports.ts
└─ lib/site.ts · stella-knowledge.ts · space-events.ts
```

## Notas

- `lucide-react` está fixado na versão 0.468.0 porque versões mais novas removeram os ícones de marcas (Instagram, LinkedIn, GitHub).
- O fundo respeita `prefers-reduced-motion`: com a opção ativa no sistema, a cena fica estática.
