![Lia Lima — Desenvolvedora Full-Stack · UI/UX](./lilly-portfolio/docs/banner.svg)

<p align="center">
  <a href="https://lillyggz.vercel.app/"><img src="https://img.shields.io/badge/ver_ao_vivo-lillyggz.vercel.app-38bdf8?style=for-the-badge&labelColor=020208" alt="Ver ao vivo"></a>
  <a href="https://www.linkedin.com/in/lia-lima-21aa74351"><img src="https://img.shields.io/badge/linkedin-Lia_Lima-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=020208" alt="LinkedIn"></a>
  <a href="mailto:lialimaa26@gmail.com"><img src="https://img.shields.io/badge/e--mail-contato-94a3b8?style=for-the-badge&logo=gmail&logoColor=white&labelColor=020208" alt="E-mail"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-020208?logo=nextdotjs&logoColor=white" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-020208?logo=react&logoColor=7dd3fc" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-020208?logo=typescript&logoColor=38bdf8" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-020208?logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/deploy-Vercel-020208?logo=vercel&logoColor=white" alt="Vercel">
  <img src="https://img.shields.io/badge/i18n-PT_|_EN-020208" alt="PT e EN">
</p>

![](./lilly-portfolio/docs/divider.svg)

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Decisões técnicas](#decisões-técnicas)
- [Tecnologias](#tecnologias)
- [Como rodar localmente](#como-rodar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Deploy](#deploy)
- [Limitações conhecidas e próximos passos](#limitações-conhecidas-e-próximos-passos)
- [Contato](#contato)

## Sobre o projeto

Portfólio pessoal de **Lia Lima**, desenvolvedora full-stack e designer de interfaces, estudante do curso Técnico em Desenvolvimento de Sistemas.

O site reúne projetos, tecnologias, experiência e serviços de freelance em uma interface com identidade visual inspirada em astronomia. Ele foi construído como um produto, e não só como uma vitrine:

- **conteúdo separado da interface**: atualizar um projeto ou um contato não exige mexer em componentes;
- **bilíngue (PT/EN)** com rotas por idioma;
- **tema claro e escuro** sem "piscar" ao carregar;
- **assistente com IA** cuja chave nunca chega ao navegador.

## Funcionalidades

| Recurso | Descrição |
|---|---|
| **Internacionalização** | Rotas `/pt` e `/en`, dicionários tipados e detecção do idioma pelo navegador ou pela última escolha do visitante |
| **Tema claro/escuro** | Troca com animação circular a partir do clique (View Transitions API), salva no `localStorage` e aplicada antes da primeira pintura |
| **Fundo em Canvas** | Céu estrelado, galáxia e nebulosa desenhados com a Canvas API, com temas de cor e efeito de "hiperespaço" |
| **Stella, assistente com IA** | Chat que responde sobre o portfólio e navega entre seções e páginas, via rota de API no servidor |
| **Paleta de comandos** | `Ctrl + K` (ou `Cmd + K`) abre uma busca para navegar, trocar idioma/tema e copiar contatos, totalmente operável pelo teclado |
| **Seção Cosmos** | Foto astronômica do dia (NASA APOD) e fase da Lua calculada no cliente |
| **Estudo de caso** | Página dedicada ao app Stellaris, com galeria de telas e história do desenvolvimento |
| **Página de freelance** | Serviços oferecidos e formulário de orçamento que gera a mensagem pronta para o WhatsApp |
| **Transições de página** | Cada tipo de página tem sua animação de entrada (`template.tsx` do App Router) |
| **Acessibilidade** | Navegação por teclado, foco preso dentro dos modais, textos alternativos e respeito a `prefers-reduced-motion` |
| **SEO** | Metadados por idioma, `sitemap.xml` com `hreflang` e imagem Open Graph gerada dinamicamente |

## Arquitetura

```mermaid
flowchart LR
    V[Visitante] --> M{middleware.ts}
    M -- "sem idioma na URL" --> R["redireciona para /pt ou /en"]
    M -- "/pt ou /en" --> P["app/[lang]<br/>páginas (Server Components)"]
    P --> D["src/data + src/lib/site.ts<br/>conteúdo"]
    P --> I["src/i18n<br/>dicionários PT/EN"]
    P --> N["NASA APOD API<br/>(cache de 6 h)"]
    C["Componentes cliente<br/>Stella · Paleta · Tema"] -- "POST" --> A["/api/stella<br/>rota no servidor"]
    A --> G["Provedor de IA<br/>(Groq, formato OpenAI)"]
```

O fluxo de uma visita:

1. O **middleware** garante que toda URL tenha o idioma. Quem entra em `/` é redirecionado conforme o cookie `lang`, o cabeçalho `Accept-Language` do navegador ou, por padrão, português.
2. As páginas em `app/[lang]` são **Server Components**: leem o conteúdo de `src/data` e os textos do dicionário do idioma, e entregam HTML pronto.
3. Só o que precisa de interação (chat, paleta de comandos, troca de tema, canvas) roda no cliente.
4. O chat chama a rota `/api/stella`, que monta o contexto, aplica os limites de uso e consulta o modelo de IA.

## Decisões técnicas

**Idioma na URL, não só no estado.** Cada idioma tem sua própria rota (`/pt/freela`, `/en/freela`). Isso permite indexação separada pelo Google, links compartilháveis no idioma certo e geração estática das duas versões com `generateStaticParams`.

**Chave de API somente no servidor.** A Stella é atendida por uma Route Handler (`/api/stella`). O navegador envia apenas a conversa; a chave fica em variável de ambiente.

**Proteção da cota gratuita.** A rota limita o tamanho de cada mensagem (500 caracteres), o histórico enviado ao modelo (12 mensagens) e o número de mensagens por visitante (15 a cada 10 minutos). O limite por visitante fica em memória: em ambiente serverless ele zera quando a função reinicia, então funciona como proteção básica, não como garantia.

**Provedor de IA intercambiável.** A rota usa o formato *chat completions* da OpenAI. Trocar de provedor é questão de mudar `STELLA_API_URL` e `STELLA_MODEL`, sem alterar código.

**Tema sem flash.** Um script curto no `<head>` lê o tema salvo e aplica `data-theme` no `<html>` antes de a página aparecer, evitando o "piscar" do tema errado. As cores são variáveis CSS, então os componentes não precisam saber qual tema está ativo.

**Conteúdo desacoplado.** Projetos, tecnologias e serviços ficam em `src/data`; contatos e links, em `src/lib/site.ts`; textos traduzidos, em `src/i18n/dictionaries.ts`. Campos vazios não são renderizados.

**Comunicação por eventos.** Componentes que não têm relação direta (por exemplo, a paleta de comandos e o fundo em canvas) conversam por `CustomEvent` no `window`, sem estado global nem bibliotecas extras.

**Desempenho da animação.** Densidade de partículas proporcional à tela, `devicePixelRatio` limitado a 1,5 e pausa automática quando a aba fica em segundo plano.

**Dependências mínimas.** Além de Next.js e React, a única biblioteca em produção é `lucide-react` (ícones).

## Tecnologias

| Camada | Escolha |
|---|---|
| Framework | Next.js 15 (App Router, Server Components, Route Handlers, Middleware) |
| Interface | React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 3 com variáveis CSS para os temas; fonte Space Grotesk via `next/font` |
| Ícones | lucide-react |
| Integrações | NASA APOD API; API de chat compatível com o formato da OpenAI (Groq) |
| Hospedagem | Vercel, com deploy contínuo a partir da branch `main` |

## Como rodar localmente

**Pré-requisitos:** Node.js 18.18 ou superior (recomendado: versão LTS) e Git.

```bash
# 1. clonar o repositório
git clone https://github.com/LiaLima17/portfolio.git

# 2. entrar na pasta do projeto
cd portfolio/lilly-portfolio

# 3. instalar as dependências
npm install

# 4. criar o arquivo de variáveis de ambiente
cp .env.example .env.local

# 5. iniciar o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:3000**. Você será redirecionado para `/pt` ou `/en`.

> No Windows (PowerShell), use `copy .env.example .env.local` no passo 4.

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarregamento automático |
| `npm run build` | Gera a versão de produção (também verifica os tipos) |
| `npm run start` | Roda a versão de produção gerada pelo `build` |

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `STELLA_API_KEY` | Para a Stella | Chave do provedor de IA ([console.groq.com](https://console.groq.com)) |
| `NASA_API_KEY` | Não | Chave da NASA ([api.nasa.gov](https://api.nasa.gov)). Sem ela, usa a `DEMO_KEY`, que tem limite baixo |
| `STELLA_MODEL` | Não | Modelo usado pela Stella (padrão: `openai/gpt-oss-120b`) |
| `STELLA_API_URL` | Não | Endpoint de outro provedor compatível |

O site funciona sem nenhuma chave; apenas a Stella fica indisponível e responde com uma mensagem de aviso.

> O arquivo `.env.local` está no `.gitignore` e **nunca** deve ser enviado ao repositório. Em produção, as variáveis são cadastradas no painel da Vercel.

## Estrutura de pastas

```
portfolio/
└─ lilly-portfolio/
   ├─ docs/                  imagens do README
   ├─ public/                arquivos estáticos (telas do Stellaris)
   └─ src/
      ├─ middleware.ts       redirecionamento por idioma
      ├─ app/
      │  ├─ [lang]/          páginas por idioma
      │  │  ├─ page.tsx               página inicial
      │  │  ├─ projetos/stellaris/    estudo de caso
      │  │  ├─ freela/                serviços e orçamento
      │  │  ├─ layout.tsx             layout, metadados e script do tema
      │  │  ├─ template.tsx           animações de transição
      │  │  └─ opengraph-image.tsx    imagem de compartilhamento
      │  ├─ api/stella/      rota do assistente com IA
      │  └─ sitemap.ts       sitemap com versões PT/EN
      ├─ components/         componentes da interface
      ├─ data/               conteúdo: projetos, tecnologias, freelas, Stellaris
      ├─ i18n/               configuração, dicionários e provider de idioma
      └─ lib/                dados do site, tema, eventos do canvas e contexto da Stella
```

## Deploy

O projeto está na Vercel com integração ao GitHub:

- todo push na branch **`main`** gera um deploy de **produção** em [lillyggz.vercel.app](https://lillyggz.vercel.app);
- pushes em outras branches geram deploys de **preview**, usados para testar mudanças antes de irem ao ar.

## Limitações conhecidas e próximos passos

- [ ] Adicionar ESLint e um script `lint` ao projeto
- [ ] Criar testes para a rota `/api/stella` (validação de entrada e limites) e para o middleware de idioma
- [ ] Trocar o limite de uso em memória por um armazenamento persistente (por exemplo, Redis), para que ele valha entre instâncias serverless
- [ ] Configurar uma pipeline de CI (GitHub Actions) rodando `build` e testes a cada pull request
- [ ] Publicar estudos de caso dos demais projetos

## Identidade visual

| Cor | Uso |
|---|---|
| `#020208` | Fundo (tema escuro) |
| `#38bdf8` | Destaques e links |
| `#2563eb` | Brilhos e gradientes |
| `#e0f2fe` | Títulos |

![](./lilly-portfolio/docs/divider.svg)

## Contato

**Lia Lima** · Desenvolvedora Full-Stack

[LinkedIn](https://www.linkedin.com/in/lia-lima-21aa74351) · [GitHub](https://github.com/LiaLima17) · [E-mail](mailto:lialimaa26@gmail.com) · [Portfólio](https://lillyggz.vercel.app/)

<p align="center">
  <sub>© 2026 Lia Lima</sub>
</p>