import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

function clicar(vezes) {
  const botao = screen.getByRole('button', { name: 'Incrementar' });
  for (let i = 0; i < vezes; i++) {
    fireEvent.click(botao);
  }
}

test('exibe um heading de nível 1 com o texto "Hello World"', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Hello World' })).toBeInTheDocument();
});

test('critério 2: existe exatamente um botão "Incrementar"', () => {
  render(<App />);
  expect(screen.getAllByRole('button')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Incrementar' })).toBeInTheDocument();
});

test('critério 3: antes de qualquer clique, exibe o texto "0"', () => {
  render(<App />);
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('critério 4: antes de qualquer clique, não exibe o texto "1"', () => {
  render(<App />);
  expect(screen.queryByText('1')).not.toBeInTheDocument();
});

test('critério 5: após 1 clique, exibe "1" e não exibe "0"', () => {
  render(<App />);
  clicar(1);
  expect(screen.getByText('1')).toBeInTheDocument();
  expect(screen.queryByText('0')).not.toBeInTheDocument();
});

test('critério 6: após 3 cliques, exibe "3"', () => {
  render(<App />);
  clicar(3);
  expect(screen.getByText('3')).toBeInTheDocument();
});

test('critério 7: após 3 cliques, o heading "Hello World" continua presente', () => {
  render(<App />);
  clicar(3);
  expect(screen.getByRole('heading', { level: 1, name: 'Hello World' })).toBeInTheDocument();
});

test.each([0, 1, 2, 5, 10])('critério 8: após %i cliques, o valor exibido é exatamente %i', (n) => {
  render(<App />);
  clicar(n);
  expect(screen.getByText(String(n))).toBeInTheDocument();
  expect(screen.queryByText(/^-/)).not.toBeInTheDocument();
});
