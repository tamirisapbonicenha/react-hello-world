# Revisão: contador

## Veredito
**APROVADO**

## Resultado de testes e build
- `npm test`: 1 arquivo de teste, 12 de 12 testes passando (vitest 5.1.2), código de saída 0.
- `npm run build`: concluído sem erros, código de saída 0. Gerou `dist/index.html` e `dist/assets/index-BFI8pdoB.js`.

## Cobertura dos critérios de aceite
| Critério | Teste em `src/App.test.jsx` |
|---|---|
| 1 (h1 "Hello World") | linhas 12-15 |
| 2 (um botão "Incrementar") | linhas 17-21 |
| 3 (começa em 0) | linhas 23-26 |
| 4 (sem "1" no início) | linhas 28-31 |
| 5 (1 clique) | linhas 33-38 |
| 6 (3 cliques) | linhas 40-44 |
| 7 (h1 após 3 cliques) | linhas 46-50 |
| 8 (valor igual a N, nunca negativo) | linhas 52-56 (`test.each` com N = 0, 1, 2, 5, 10) |

## Problemas
Nenhum bloqueante.

### Observações menores (não bloqueiam)
1. `src/App.test.jsx:12`: o teste do h1 (vindo da spec hello-world) não tem o prefixo "critério 1:" no nome, diferente dos demais. Correção sugerida: renomear para indicar o critério, se a rastreabilidade for importante.
2. `src/App.test.jsx:1`: os testes usam `fireEvent.click`. `userEvent` simula melhor um clique real, mas não está instalado no projeto e `fireEvent` atende à spec. Correção sugerida: manter assim, ou adicionar `@testing-library/user-event` em uma mudança separada se quiser esse nível de realismo.
