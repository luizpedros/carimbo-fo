# Carimbo FO

Sistema gerador de pré-carimbo para fibra óptica — Vivo DF

## Tecnologias

- React 18
- TypeScript
- Vite
- CSS Modules
- GitHub Pages

## Como rodar localmente

```bash
npm install
npm run dev
```

## Como fazer deploy

```bash
npm run deploy
```

## Estrutura

```
src/
  components/
    Header.tsx        # Barra superior
    TabBar.tsx        # Abas de navegação
    FormMovel.tsx     # Formulário Rede Móvel
    FormB2B.tsx       # Formulário B2B
    FormColar.tsx     # Colar carimbo
    Resultado.tsx     # Exibição do resultado
    Field.tsx         # Componentes reutilizáveis
  types/
    index.ts          # Tipos TypeScript
  utils/
    index.ts          # Funções utilitárias
  App.tsx
  main.tsx
```
