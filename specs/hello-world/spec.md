# Spec: hello-world

**Status:** aprovada

## 1. Objetivo
Aplicação React de uma única tela que exibe "Hello World", com testes automatizados e deploy via GitHub Actions.

## 2. Escopo
- Página única renderizada pelo React (Vite).
- Um componente `App` com um `<h1>` contendo exatamente "Hello World".
- Testes automatizados com Vitest + Testing Library.
- Workflow de GitHub Actions que testa, builda e publica no GitHub Pages.

## 3. Critérios de aceite
1. Ao renderizar `App`, existe um elemento `heading` de nível 1 com texto "Hello World".
2. `npm test` executa a suíte e termina com código de saída 0.
3. `npm run build` gera `dist/index.html` sem erros.
4. `vite.config.js` define `base: './'`.
5. Existe `.github/workflows/deploy.yml` que roda em push para `main`, executa testes, build e publica `dist/` no GitHub Pages.

## 4. Fora de escopo
- Roteamento, estado global, estilização elaborada.
- Backend ou banco de dados.
- Domínio customizado.
