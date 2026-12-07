# VibeLab AI

Uma experiência front-end interativa para gerar direção visual de interfaces com IA.

**[Ver online](https://gabrielbelluco.github.io/vibelab-ai/)**

O projeto nasce com três pilares:

- um mascote interativo que reage ao estado da interface;
- uma área de prompt para transformar ideias em direção visual;
- uma base preparada para evoluir com Rive, Framer Motion e API de IA.

## Stack

- React 19 e TypeScript
- Vite
- Framer Motion
- Rive
- Lucide Icons
- Deploy automático no GitHub Pages com GitHub Actions

## Rodando localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Status e próximos passos

Projeto em desenvolvimento. A geração de direção visual hoje é feita localmente, sem chamada a modelo de IA.

- adicionar um arquivo `.riv` real em `public/rive`;
- conectar o formulário a uma rota de IA;
- trocar a geração local por resposta estruturada do modelo.
