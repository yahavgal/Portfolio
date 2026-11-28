import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

test('visitors can discover Synapse, explore its details, and return to projects', async () => {
  window.history.replaceState({}, '', '/');
  window.scrollTo = jest.fn();
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Code meetsintuition.');
  fireEvent.click(screen.getByRole('link', { name: 'View my work' }));
  const explore = await screen.findByRole('button', { name: 'Explore Synapse' });
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
  expect(screen.getByRole('button', { name: 'Explore Shrine' })).toBeInTheDocument();
  explore.focus();
  fireEvent.click(explore);
  const dialog = screen.getByRole('dialog', { name: 'Synapse' });
  expect(within(dialog).getByText('In development')).toBeInTheDocument();
  fireEvent.keyDown(within(dialog).getByRole('tab', { name: 'Overview' }), { key: 'ArrowRight' });
  expect(within(dialog).getByRole('tab', { name: 'Features' })).toHaveAttribute('aria-selected', 'true');
  expect(within(dialog).getByRole('heading', { name: 'Key features' })).toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(explore).toHaveFocus();
});
