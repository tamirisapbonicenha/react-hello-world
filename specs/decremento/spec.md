# Spec: decremento

**Status:** aprovada

## 1. Objetivo
Adicionar à tela principal um botão "Decrementar", ao lado do botão "Incrementar", que diminui em 1 o número do contador, sem nunca deixá-lo abaixo de 0, e remover o título "Hello World" da tela, deixando na tela apenas o contador e os dois botões.

## 2. Escopo
- Na tela principal (`App`), exibir um segundo botão com o texto visível "Decrementar", ao lado do botão "Incrementar" existente. A ordem é: "Incrementar" primeiro, "Decrementar" depois.
- A cada clique em "Decrementar", o número exibido diminui em exatamente 1, desde que o valor atual seja maior que 0.
- **Limite inferior (decisão: mínimo = 0):** o número exibido nunca é menor que 0. Com o valor em 0, um clique em "Decrementar" não altera o número e o botão continua habilitado. Não há "dívida" acumulada: cliques em "Decrementar" com o valor em 0 não afetam cliques posteriores em "Incrementar".
- **Remoção do título "Hello World" (decisão da pessoa responsável):** o `<h1>` "Hello World" sai da tela principal. Esta mudança substitui o critério 1 da spec `hello-world` e o critério 1 da spec `contador`, que exigiam o h1. Após a mudança, a tela contém apenas o número e os dois botões, sem outro texto de título ou descrição.
- Todo o comportamento da spec `contador` permanece válido (botão "Incrementar", valor inicial 0, número como único texto de seu elemento, incremento de 1 por clique), com as exceções desta seção.
- **Substituição do critério 8 da spec `contador`:** o critério 8 de `specs/contador/spec.md` ("O número exibido nunca é negativo nem diminui: após qualquer sequência de N cliques (N ≥ 0), o valor exibido é exatamente N") é **substituído** por esta spec. A parte "nunca é negativo" é mantida (agora como limite mínimo 0); a parte "nunca diminui" e a fórmula "valor exibido = N" deixam de valer para sequências que incluam "Decrementar". O novo comportamento está definido nos critérios 9 e 10 abaixo. Em sequências apenas de "Incrementar", o valor continua sendo N.
- **Ajuste ao escopo da spec `contador`:** a frase "Exibir um único botão" e os itens "Não entra: decremento" e "Fora de escopo: Botão de decremento" da spec `contador` deixam de valer; a tela passa a ter exatamente dois botões.
- Testes automatizados com Vitest + Testing Library cobrindo os critérios abaixo. O teste que cobre o critério 8 antigo deve ser atualizado para refletir o critério 9 desta spec.

**Não entra:** reset, persistência, estilização elaborada, valores negativos, desabilitar o botão no limite e criação de novos componentes além do necessário (ver seção 4).

## 3. Critérios de aceite
1. **(Substitui o critério 1 das specs `hello-world` e `contador`.)** Ao renderizar `App`, não existe nenhum elemento `heading` de nível 1 com texto "Hello World", e a tela não contém nenhum texto além do número do contador e dos dois botões.
2. Ao renderizar `App`, existe exatamente um elemento com papel `button` e nome acessível "Incrementar" (critério 2 da spec `contador` continua válido).
3. Ao renderizar `App`, existe exatamente um elemento com papel `button` e nome acessível "Decrementar".
4. Ao renderizar `App`, existem exatamente dois elementos com papel `button`, e na ordem do documento o primeiro é "Incrementar" e o segundo é "Decrementar".
5. Ao renderizar `App`, e antes de qualquer clique, existe um elemento cujo texto é exatamente "0" e não existe nenhum elemento cujo texto seja exatamente "1" (critérios 3 e 4 da spec `contador` continuam válidos).
6. Após 1 clique em "Incrementar" e 1 clique em "Decrementar", existe um elemento cujo texto é exatamente "0" e não existe nenhum elemento cujo texto seja exatamente "1".
7. Após 3 cliques em "Incrementar" e 1 clique em "Decrementar", existe um elemento cujo texto é exatamente "2" e não existe nenhum elemento cujo texto seja exatamente "3".
8. Após 3 cliques consecutivos em "Incrementar" (sem usar "Decrementar"), existe um elemento cujo texto é exatamente "3" (critérios 5 e 6 da spec `contador` continuam válidos), (o `<h1>` "Hello World" não existe mais, conforme critério 1).
9. **(Substitui o critério 8 da spec `contador`.)** Limite inferior: antes de qualquer outro clique, após 1 clique em "Decrementar" existe um elemento cujo texto é exatamente "0", não existe nenhum elemento cujo texto seja exatamente "-1", e o botão "Decrementar" continua habilitado. Após 5 cliques consecutivos em "Decrementar" a partir do estado inicial, o resultado é o mesmo: "0" presente e nenhum elemento com texto iniciado por "-".
10. **(Substitui o critério 8 da spec `contador`.)** Para qualquer sequência de cliques em "Incrementar" (+1) e "Decrementar" (-1, mas parando em 0), o valor exibido é igual ao resultado de aplicar a sequência partindo de 0 com piso em 0, e nunca é negativo. Verificar ao menos: (a) Decrementar, Decrementar, Incrementar resulta em "1"; (b) Incrementar, Incrementar, Decrementar, Decrementar, Decrementar, Incrementar resulta em "1".
11. `npm test` executa a suíte completa e termina com código de saída 0. Os testes que verificavam o h1 "Hello World" (spec `hello-world`) e o critério 8 antigo do contador são atualizados para refletir os critérios 1, 9 e 10 desta spec.
12. `npm run build` gera `dist/index.html` sem erros.

## 4. Fora de escopo
- **Valores negativos (decisão para revisão humana):** esta spec define o mínimo como 0. Permitir números negativos, ou um mínimo configurável, não será feito agora.
- Desabilitar o botão "Decrementar" (atributo `disabled`) quando o valor for 0, ou qualquer outro indicativo visual do limite; hoje o clique no mínimo é apenas ignorado (decisão para revisão humana).
- Botão de reset / zerar contador.
- Persistência do valor (localStorage, backend, URL); ao recarregar a página o número volta a 0.
- Limite máximo, passo configurável, formatação do número (separador de milhar etc.).
- Estilização elaborada (CSS customizado, animações, temas) e definição de layout além de "Decrementar" aparecer ao lado de "Incrementar".
- Novos componentes além do estritamente necessário; o contador pode continuar no `App`.
- Atalhos de teclado além do comportamento nativo de um botão.
- Edição de `specs/contador/spec.md` para marcar o critério 8 como substituído; esta spec é a referência da substituição.
- Alterações no workflow de deploy ou na configuração do Vite.
