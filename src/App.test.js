import { render, screen } from '@testing-library/react';
import App from './App';

test('renders mfe7 heading', () => {
  render(<App />);
  expect(screen.getByText(/mfe7/i)).toBeInTheDocument();
});
