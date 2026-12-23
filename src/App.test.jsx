import { render, screen } from '@testing-library/react';
import App from './App';

test('exibe um heading de nível 1 com o texto "Hello World"', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Hello World' })).toBeInTheDocument();
});
