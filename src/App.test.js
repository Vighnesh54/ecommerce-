import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the publish panel route', () => {
  window.history.pushState({}, '', '/publish-to-server');

  render(<App />);

  expect(screen.getAllByText(/publish to server/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/select a target/i)).toBeInTheDocument();
});
