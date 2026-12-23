# Revisão: decremento

## Veredito
**APROVADO**

## Resultado de testes e build
- `npm test`: 1 arquivo de teste, 17 testes passando, código de saída 0.
- `npm run build`: concluído sem erros, código de saída 0. Gerou `dist/index.html`.

## Cobertura dos critérios de aceite
| # | Critério | Teste em `src/App.test.jsx` |
|---|---|---|
| 1 | Sem h1 "Hello World" e sem texto além do número e dos botões | linhas 18-23 |
| 2 | Exatamente um botão "Incrementar" | linhas 25-28 |
| 3 | Exatamente um botão "Decrementar" | linhas 30-33 |
| 4 | Dois botões, nesta ordem | linhas 35-41 |
| 5 | Estado inicial: "0" presente, "1" ausente | linhas 43-47 |
| 6 | +1 e -1: "0" presente, "1" ausente | linhas 49-55 |
| 7 | +3 e -1: "2" presente, "3" ausente | linhas 57-63 |
| 8 | +3 sem decrementar: "3" presente (e `test.each` com N = 0, 1, 2, 5, 10) | linhas 65-69, 103-108 |
| 9 | Limite inferior em 0 | linhas 71-77, 79-84 |
| 10 | Sequências com piso em 0 (10a e 10b) | linhas 86-92, 94-101 |
| 11 | `npm test` com código 0 | execução |
| 12 | `npm run build` gera `dist/index.html` | execução |

## Problemas
Nenhum bloqueante.

### Observações menores (não bloqueiam)
1. `src/App.test.jsx:103`: o rótulo do `test.each` menciona "critério 8", que também é o número de um critério desta spec. Correção sugerida: renomear para "contador herdado: só incrementos".
2. `src/App.test.jsx:71` e `:79`: o critério 9 tem dois testes. Correção sugerida, se quiser seguir "um teste por critério": agrupar sob `describe('critério 9')`.
3. Os testes usam `fireEvent`, não `userEvent`. Válido, sem ação necessária.
