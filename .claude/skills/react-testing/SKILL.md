---
name: react-testing
description: Convenções de testes para componentes React neste projeto (Vitest + Testing Library). Use ao escrever ou revisar testes.
---

# Testes React neste projeto

Stack: **Vitest** (runner) + **@testing-library/react** (renderização) + **jsdom** (DOM).

## Regras

- Teste comportamento visível, não detalhes internos: prefira `getByRole` e `getByText`.
- Um teste por critério de aceite. Nomeie o teste com o critério.
- Toda asserção deve checar algo real. Proibido `expect(true).toBe(true)` ou testes sem `expect`.
- Arquivos de teste ficam ao lado do componente: `App.test.jsx`.

## Exemplo

```jsx
import { render, screen } from '@testing-library/react';
import App from './App';

test('exibe a mensagem Hello World', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hello World' })).toBeInTheDocument();
});
```

`toBeInTheDocument` requer `@testing-library/jest-dom` importado no setup dos testes.
