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
| Nome, frase do hero, Instagram, destino do formulário | `src/lib/site.ts` |
| Projetos, tags e links (GitHub / ao vivo) | `src/data/projects.ts` |
| Texto do "Sobre mim" | `src/components/About.tsx` |
| Cores globais, vidro (`.glass`) e botão neon | `src/app/globals.css` |
| Fundo espacial (estrelas, buraco negro, meteoros) | `src/components/SpaceBackground.tsx` |

### Links dos projetos

Em `src/data/projects.ts`, preencha `github` e `live` de cada projeto. Enquanto estiverem vazios, os botões aparecem como "em breve".

### Formulário de orçamento

Em `src/lib/site.ts`, no bloco `contact`:

- `whatsapp: "5511999999999"` → o envio abre o WhatsApp com a mensagem pronta.
- `email: "voce@exemplo.com"` → o envio abre o aplicativo de e-mail.
- Ambos vazios (padrão) → a mensagem é copiada e o visitante é levado à DM do Instagram.

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx        # fonte Space Grotesk + metadados
│  ├─ page.tsx          # composição das seções
│  └─ globals.css
├─ components/
│  ├─ SpaceBackground.tsx
│  ├─ Header.tsx
│  ├─ Hero.tsx
│  ├─ About.tsx
│  ├─ Projects.tsx · ProjectCard.tsx
│  ├─ Contact.tsx
│  ├─ QuoteProvider.tsx · QuoteModal.tsx · QuoteButton.tsx
│  ├─ SectionHeading.tsx
│  └─ Footer.tsx
├─ data/projects.ts
└─ lib/site.ts
```

## Notas

- `lucide-react` está fixado na versão 0.468.0 porque versões mais novas removeram os ícones de marcas (Instagram, LinkedIn, GitHub).
- O fundo respeita `prefers-reduced-motion`: com a opção ativa no sistema, a cena fica estática.
