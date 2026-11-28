# Portfólio — Mateus Tomaz

Portfólio pessoal feito com **Next.js (App Router) + React 19 + TypeScript + Tailwind CSS 4**.

## Rodando localmente

Requisito: Node.js 20.9 ou superior.

```bash
pnpm install     # ou npm install
pnpm dev         # abre em http://localhost:3000
pnpm build       # build de produção
pnpm start       # roda o build de produção
```

## Estrutura

```
public/
  favicon.svg
  images/                     foto, certificados e imagens do projeto Evoluir
src/
  app/
    layout.tsx                fontes (Google Fonts), metadados e SEO
    page.tsx                  monta a página
    globals.css               todos os estilos e animações
  components/
    Portfolio.tsx             a página inteira: textos e layout
  lib/
    portfolio-controller.ts   estado e efeitos de rolagem
```

`Portfolio.tsx` é um Client Component (`'use client'`). O HTML é gerado no servidor
normalmente; as animações começam quando a página carrega no navegador.

## Onde mudar cada coisa

| O que | Onde |
| --- | --- |
| Textos, links, seções | `src/components/Portfolio.tsx` |
| Certificados (título, ano, imagem) | `certData` em `src/lib/portfolio-controller.ts` |
| Palavras que trocam no título do topo | `words` em `src/lib/portfolio-controller.ts` |
| Mostrar os outros projetos de novo | em `renderVals()`, troque `show1`, `show2`, `show3` (e `showTabs`) para `true` |
| Cor de destaque | `<Portfolio accent="#67b25f" />` em `src/app/page.tsx` (e o verde em `globals.css`) |
| Imagens | `public/images/` |

## Seções

1. **Topo** — notebook 3D que abre com a rolagem, digita "hello world" e a câmera mergulha na tela.
2. **Sobre** — foto com moldura de seleção que endireita ao entrar na tela.
3. **Projetos** — Evoluir, com o site em miniatura (rola no hover) e as 8 pranchas da identidade visual.
4. **Certificados** — carrossel 3D; clique no certificado da frente para ver em tamanho maior.
5. **Contato** — botão que abre o e-mail.

## Acessibilidade

- Painel de acessibilidade (ícone na borda direita): reduzir animações, cursor padrão,
  aumentar texto e alto contraste. As escolhas ficam salvas no navegador.
- Quem ativa "reduzir movimento" no sistema já recebe a versão sem animações.
- O cursor customizado só aparece em dispositivos com mouse.

## Deploy na Vercel

Suba o projeto para o GitHub e importe na Vercel. Ela detecta o Next.js sozinha.
