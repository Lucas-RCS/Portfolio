# Portifolio

Portfólio pessoal desenvolvido com React, TypeScript e Vite.

- Link: [lucasribeiro.dev.br](https://lucasribeiro.dev.br)

## Visao Geral

Este projeto apresenta:

- Landing page de portfólio com seções.
- Suporte a dois idiomas na interface (PT e EN).
- Carregamento dinâmico dos projetos a partir de um arquivo JSON estático.
- Estratégia de cache para evitar conteúdo desatualizado em `projects.json` e otimizar performance dos assets.

## Tecnologias Utilizadas

- React 19
- TypeScript
- Vite
- Express
- Tailwind CSS
- Motion
- Lucide React

## Requisitos

- Node.js (recomendado: versão LTS recente)
- npm

## Como Executar Localmente

1. Instale as dependências:

```bash
npm install
```

2. Inicie o projeto em modo desenvolvimento:

```bash
npm run dev
```

3. Acesse no navegador:

```text
http://localhost:3000
```

Observacao:

- O comando `dev` executa `server.ts` com `tsx`, e o Vite roda em modo middleware.

## Scripts Disponiveis

- `npm run dev`
  Inicia o servidor em desenvolvimento (Express + Vite middleware).

- `npm run build`
  Gera build do front-end com Vite e empacota o servidor em `dist/server.cjs`.

- `npm run start`
  Executa o servidor de produção a partir de `dist/server.cjs`.

- `npm run preview`
  Executa preview do build estático do Vite.

- `npm run lint`
  Valida tipos com TypeScript (`tsc --noEmit`).

- `npm run clean`
  Remove artefatos gerados em build.

## Estrutura de Pastas

```text
.
|-- public/
|   |-- projects.json
|   `-- documents/
|-- src/
|   |-- components/
|   |-- assets/
|   |-- App.tsx
|   |-- data.ts
|   |-- index.css
|   |-- main.tsx
|   `-- types.ts
|-- server.ts
|-- vite.config.ts
|-- tsconfig.json
`-- package.json
```

## 👤 Autor

**Lucas Ribeiro**
Desenvolvedor Front-end | UI/UX Design

- GitHub: [@Lucas-RCS](https://github.com/Lucas-RCS)
- Site: [lucasribeiro.dev.br](https://lucasribeiro.dev.br)

## 📄 Licença

Este projeto está disponível para fins de estudo e portfólio.
