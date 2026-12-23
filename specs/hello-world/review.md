# Review: hello-world

**Veredito: APROVADO** (critérios 1–4; critério 5 é escopo do deployer)

## Resultados
- `npm test`: exit 0, 1 teste passou.
- `npm run build`: exit 0, gerou `dist/index.html` e `dist/assets/*.js`.

## Cobertura dos critérios de aceite
1. Heading nível 1 "Hello World": coberto por `src/App.test.jsx`.
2. `npm test` com exit 0: verificado.
3. `npm run build` gera `dist/index.html`: verificado.
4. `base: './'` em `vite.config.js`: verificado por leitura.
5. Workflow de deploy: pendente, a cargo do deployer.

## Problemas
Nenhum bloqueante.
