import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

function incrementar(vezes = 1) {
  const botao = screen.getByRole('button', { name: 'Incrementar' });
  for (let i = 0; i < vezes; i++) {
    fireEvent.click(botao);
  }
}

function decrementar(vezes = 1) {
  const botao = screen.getByRole('button', { name: 'Decrementar' });
  for (let i = 0; i < vezes; i++) {
    fireEvent.click(botao);
  }
}

test('critério 1: não exibe o h1 "Hello World" e a tela só tem o número e os dois botões', () => {
  const { container } = render(<App />);
  expect(screen.queryByRole('heading', { level: 1, name: 'Hello World' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  expect(container.textContent).toBe('0IncrementarDecrementar');
});

test('critério 2: existe exatamente um botão "Incrementar"', () => {
  render(<App />);
  expect(screen.getAllByRole('button', { name: 'Incrementar' })).toHaveLength(1);
});

test('critério 3: existe exatamente um botão "Decrementar"', () => {
  render(<App />);
  expect(screen.getAllByRole('button', { name: 'Decrementar' })).toHaveLength(1);
});

test('critério 4: existem exatamente dois botões, "Incrementar" antes de "Decrementar"', () => {
  render(<App />);
  const botoes = screen.getAllByRole('button');
  expect(botoes).toHaveLength(2);
  expect(botoes[0]).toHaveAccessibleName('Incrementar');
  expect(botoes[1]).toHaveAccessibleName('Decrementar');
});

test('critério 5: antes de qualquer clique, exibe "0" e não exibe "1"', () => {
  render(<App />);
  expect(screen.getByText('0')).toBeInTheDocument();
  expect(screen.queryByText('1')).not.toBeInTheDocument();
});

test('critério 6: após 1 incremento e 1 decremento, exibe "0" e não exibe "1"', () => {
  render(<App />);
  incrementar(1);
  decrementar(1);
  expect(screen.getByText('0')).toBeInTheDocument();
  expect(screen.queryByText('1')).not.toBeInTheDocument();
});

test('critério 7: após 3 incrementos e 1 decremento, exibe "2" e não exibe "3"', () => {
  render(<App />);
  incrementar(3);
  decrementar(1);
  expect(screen.getByText('2')).toBeInTheDocument();
  expect(screen.queryByText('3')).not.toBeInTheDocument();
});

test('critério 8: após 3 incrementos consecutivos, exibe "3"', () => {
  render(<App />);
  incrementar(3);
  expect(screen.getByText('3')).toBeInTheDocument();
});

test('critério 9: limite inferior, 1 decremento no estado inicial mantém "0", sem "-1", e o botão continua habilitado', () => {
  render(<App />);
  decrementar(1);
  expect(screen.getByText('0')).toBeInTheDocument();
  expect(screen.queryByText('-1')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Decrementar' })).toBeEnabled();
});

test('critério 9: limite inferior, 5 decrementos consecutivos mantêm "0" e nenhum texto iniciado por "-"', () => {
  render(<App />);
  decrementar(5);
  expect(screen.getByText('0')).toBeInTheDocument();
  expect(screen.queryByText(/^-/)).not.toBeInTheDocument();
});

test('critério 10a: Decrementar, Decrementar, Incrementar resulta em "1"', () => {
  render(<App />);
  decrementar(2);
  incrementar(1);
  expect(screen.getByText('1')).toBeInTheDocument();
  expect(screen.queryByText(/^-/)).not.toBeInTheDocument();
});

test('critério 10b: Incrementar x2, Decrementar x3, Incrementar resulta em "1"', () => {
  render(<App />);
  incrementar(2);
  decrementar(3);
  incrementar(1);
  expect(screen.getByText('1')).toBeInTheDocument();
  expect(screen.queryByText(/^-/)).not.toBeInTheDocument();
});

test.each([0, 1, 2, 5, 10])('critério 8 (contador, só incrementos): após %i cliques em "Incrementar", exibe exatamente %i', (n) => {
  render(<App />);
  incrementar(n);
  expect(screen.getByText(String(n))).toBeInTheDocument();
  expect(screen.queryByText(/^-/)).not.toBeInTheDocument();
});
