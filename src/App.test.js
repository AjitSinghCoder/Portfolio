import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio hero and navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Ajit Kumar Singh/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /Main navigation/i })).toBeInTheDocument();
});
