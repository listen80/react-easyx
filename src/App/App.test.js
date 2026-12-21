import { render, screen } from '@testing-library/react';
import App from './App';

test('renders easyX 示例', () => {
  render(<App />);
  const linkElement = screen.getByText(/点我/);
  expect(linkElement).toBeInTheDocument();
});
