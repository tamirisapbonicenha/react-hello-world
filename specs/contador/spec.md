# Spec: contador

**Status:** aprovada

## 1. Objetivo
Adicionar à tela principal um botão "Incrementar" que aumenta em 1 um número exibido na tela, começando em 0.

## 2. Escopo
- Na tela principal (`App`), exibir um número inteiro, com valor inicial 0.
- Exibir um único botão com o texto visível "Incrementar".
- A cada clique no botão, o número exibido aumenta em exatamente 1.
- O número é exibido como único conteúdo textual de seu próprio elemento (sem texto adicional junto, como "Contagem: 0"), para que possa ser localizado pelo texto.
- O `<h1>` "Hello World" da spec hello-world permanece na tela, inalterado.
- Testes automatizados com Vitest + Testing Library cobrindo os critérios abaixo.

**Não entra:** decremento, reset, persistência, estilização elaborada e criação de novos componentes além do necessário (ver seção 4).

## 3. Critérios de aceite
1. Ao renderizar `App`, continua existindo um elemento `heading` de nível 1 com texto "Hello World" (critério 1 da spec hello-world não pode regredir).
2. Ao renderizar `App`, existe exatamente um elemento com papel `button` e nome acessível "Incrementar".
3. Ao renderizar `App`, e antes de qualquer clique, existe na tela um elemento cujo texto é exatamente "0".
4. Ao renderizar `App`, e antes de qualquer clique, não existe na tela nenhum elemento cujo texto seja exatamente "1".
5. Após 1 clique no botão "Incrementar", existe um elemento cujo texto é exatamente "1" e não existe nenhum elemento cujo texto seja exatamente "0".
6. Após 3 cliques consecutivos no botão "Incrementar", existe um elemento cujo texto é exatamente "3".
7. Após 3 cliques, o `<h1>` "Hello World" continua presente.
8. O número exibido nunca é negativo nem diminui: após qualquer sequência de N cliques (N ≥ 0), o valor exibido é exatamente N.
9. `npm test` executa a suíte completa (incluindo os testes da spec hello-world) e termina com código de saída 0.
10. `npm run build` gera `dist/index.html` sem erros.

## 4. Fora de escopo
- Botão de decremento.
- Botão de reset / zerar contador.
- Persistência do valor (localStorage, backend, URL); ao recarregar a página o número volta a 0.
- Estilização elaborada (CSS customizado, animações, temas).
- Novos componentes além do estritamente necessário; o contador pode viver no `App`.
- Limite máximo, passo configurável, formatação do número (separador de milhar etc.).
- Atalhos de teclado além do comportamento nativo de um botão.
- Alterações no workflow de deploy ou na configuração do Vite.
