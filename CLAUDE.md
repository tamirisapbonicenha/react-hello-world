# CLAUDE.md

Instruções do projeto `react-hello-world` (React + Vite, Vitest + Testing Library).

## Fluxo de features

Toda feature segue esta ordem, usando os agentes de `.claude/agents/`:

1. **`especificador`** cria `specs/<feature>/spec.md` com critérios de aceite verificáveis e `**Status:** rascunho`.
   - **Gate humano:** pare aqui e peça aprovação da spec. Não chame o `desenvolvedor` até que a pessoa mude a linha para `**Status:** aprovada`.
   - Só a pessoa altera esse campo para `aprovada`. Nunca altere o status por conta própria.
2. **`desenvolvedor`** implementa a spec e escreve os testes. Ele só começa se o status for `aprovada`.
3. **`revisor`** revisa contra a spec, roda `npm test` e `npm run build` e grava `specs/<feature>/review.md`.
4. Se o veredito for **APROVADO**, siga a seção "Entrega via branch e PR".

Se o veredito for **REPROVADO**, não abra PR. Volte ao `desenvolvedor` com os problemas do `review.md`.

## Entrega via branch e PR

Executar somente após veredito APROVADO em `specs/<feature>/review.md`.

### Branch
- Criar a partir de `main` atualizada (`git checkout main && git pull`). Nunca commitar direto em `main`.
- Nome da branch: `feature/<feature>`, com `<feature>` em kebab-case igual ao nome da pasta em `specs/`. Exemplo: `feature/contador`.

### Commit
- Incluir somente os arquivos da feature (código, testes, `specs/<feature>/`). Não incluir `dist/` nem `node_modules/`.
- Mensagem no formato Conventional Commits, por exemplo `feat: adiciona contador de cliques`.
- Terminar a mensagem com:
  `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`

### Pull request
- Abrir com `gh pr create`, contra a branch `main`, sem confirmação humana prévia.
- Título: o mesmo assunto do commit, em português.
- Corpo, nesta ordem e com estes títulos de seção:

```
## Resumo
<uma ou duas frases sobre o que a feature faz>

## Especificação
`specs/<feature>/spec.md`

## Critérios de aceite
<lista copiada da spec, com checkbox>

## Revisão
Veredito: APROVADO. Relatório em `specs/<feature>/review.md`.

## Testes
- `npm test`: <resultado>
- `npm run build`: <resultado>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

- Não fazer merge do PR. A aprovação e o merge são da revisão humana.
- Ao final, informar a URL do PR.

### Limites
- Não força push (`--force`) nem reescreve histórico de `main`.
- Se `gh` não estiver autenticado ou o push falhar, parar e reportar o erro, sem contornar.

## Comandos úteis
- Testes: `npm test`
- Build: `npm run build`
- Dev: `npm run dev`
