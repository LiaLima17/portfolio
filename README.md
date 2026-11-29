![Lia Lima — Desenvolvedora Full-Stack · UI/UX](./lilly-portfolio/docs/banner.svg)

<p align="center">
  <a href="https://lillyggz.vercel.app/"><img src="https://img.shields.io/badge/ver_ao_vivo-lillyggz.vercel.app-38bdf8?style=for-the-badge&labelColor=020208" alt="Ver ao vivo"></a>
  <a href="https://www.linkedin.com/in/lia-lima-21aa74351"><img src="https://img.shields.io/badge/linkedin-Lia_Lima-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=020208" alt="LinkedIn"></a>
  <a href="mailto:limalia579@gmail.com"><img src="https://img.shields.io/badge/e--mail-contato-94a3b8?style=for-the-badge&logo=gmail&logoColor=white&labelColor=020208" alt="E-mail"></a>
</p>

![](./lilly-portfolio/docs/divider.svg)

## Sobre o projeto

Portfólio pessoal de **Lia Lima**, desenvolvedora full-stack e designer de interfaces. Reúne projetos, tecnologias e formas de contato em uma interface com identidade visual inspirada em astronomia.

O objetivo foi construir um site que funcione como produto: rápido, acessível e com o conteúdo separado da interface, para que atualizar projetos ou dados de contato não exija mexer em componentes.

## Funcionalidades

| Recurso | Descrição |
|---|---|
| **Fundo em Canvas** | Céu estrelado com buraco negro e lente gravitacional, desenhado com a Canvas API |
| **Stella, assistente com IA** | Chat que responde sobre o portfólio e navega entre as seções, via rota de API no servidor |
| **Seção Cosmos** | Foto astronômica do dia (NASA APOD) e fase da Lua calculada no cliente |
| **Estudos de caso** | Página dedicada por projeto, com telas e história do desenvolvimento |
| **Acessibilidade** | Navegação por teclado, textos alternativos e suporte a `prefers-reduced-motion` |
| **SEO** | Metadados e imagem Open Graph gerada dinamicamente |

## Decisões técnicas

- **Chave de API somente no servidor:** a Stella é atendida por uma rota do App Router (`/api/stella`); o navegador nunca recebe a chave.
- **Proteção de cota:** limite de mensagens por visitante, de tamanho de mensagem e de histórico enviado ao modelo. O limite é mantido em memória, o que em ambiente serverless funciona como proteção básica, não como garantia.
- **Conteúdo desacoplado:** projetos, tecnologias e dados do site ficam em `src/data` e `src/lib/site.ts`. Campos vazios simplesmente não são renderizados.
- **Desempenho da animação:** densidade de partículas proporcional à tela, `devicePixelRatio` limitado a 2 e pausa automática quando a aba fica em segundo plano.

## Tecnologias

<p>
  <img src="https://img.shields.io/badge/Next.js_15-020208?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React_19-020208?style=for-the-badge&logo=react&logoColor=7dd3fc" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-020208?style=for-the-badge&logo=typescript&logoColor=38bdf8" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-020208?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Vercel-020208?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel">
</p>

- **Framework:** Next.js 15 (App Router) com React 19
- **Linguagem:** TypeScript
- **Estilo:** Tailwind CSS, fonte Space Grotesk via `next/font`
- **Ícones:** lucide-react
- **Integrações:** NASA APOD API e API de chat compatível com o formato da OpenAI (Groq)
- **Deploy:** Vercel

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

Acesse **http://localhost:3000**.

> No Windows (PowerShell), use `copy .env.example .env.local` no passo 4.

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `STELLA_API_KEY` | Para a Stella | Chave do provedor de IA ([console.groq.com](https://console.groq.com)) |
| `NASA_API_KEY` | Não | Chave da NASA ([api.nasa.gov](https://api.nasa.gov)). Sem ela, usa a chave de demonstração |
| `STELLA_MODEL` | Não | Modelo usado pela Stella |
| `STELLA_API_URL` | Não | Endpoint de outro provedor compatível |

O site funciona sem nenhuma chave; apenas a Stella fica indisponível.

## Estrutura

```
portfolio/
└─ lilly-portfolio/
   ├─ docs/          imagens do README
   ├─ public/        arquivos estáticos (imagens dos projetos)
   └─ src/
      ├─ app/        páginas, layout e rotas de API (App Router)
      ├─ components/ componentes da interface
      ├─ data/       conteúdo: projetos, tecnologias, e-sports
      └─ lib/        dados do site e configurações
```

## Identidade visual

| Cor | Uso |
|---|---|
| `#020208` | Fundo |
| `#38bdf8` | Destaques e links |
| `#2563eb` | Brilhos e gradientes |
| `#e0f2fe` | Títulos |

![](./lilly-portfolio/docs/divider.svg)

## Contato

**Lia Lima** · Desenvolvedora Full-Stack

[LinkedIn](https://www.linkedin.com/in/lia-lima-21aa74351) · [E-mail](mailto:limalia579@gmail.com) · [Portfólio](https://lillyggz.vercel.app/)

<p align="center">
  <sub>© 2026 Lia Lima</sub>
</p>