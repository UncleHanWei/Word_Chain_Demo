import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home page', () => {
  render(<App />);
  expect(screen.getByText('Word Chain Demo')).toBeInTheDocument();
  expect(screen.getByText('開始遊戲')).toBeInTheDocument();
});
