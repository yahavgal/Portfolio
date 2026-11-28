import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

test('Synapse shows only its development overview while Shrine keeps its case study', async () => {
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
  expect(within(dialog).getByText(/Synapse is/)).toBeInTheDocument();
  expect(within(dialog).queryByRole('tablist')).not.toBeInTheDocument();
  expect(within(dialog).queryByRole('heading', { name: /The problem|The approach|Key features|Challenges & learnings|Results & progress/ })).not.toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(explore).toHaveFocus();

  fireEvent.click(screen.getByRole('button', { name: 'Explore Shrine' }));
  const shrineDialog = screen.getByRole('dialog', { name: 'Shrine' });
  expect(within(shrineDialog).getAllByRole('tab')).toHaveLength(4);
  fireEvent.keyDown(within(shrineDialog).getByRole('tab', { name: 'Overview' }), { key: 'ArrowRight' });
  expect(within(shrineDialog).getByRole('tab', { name: 'Features' })).toHaveAttribute('aria-selected', 'true');
  expect(within(shrineDialog).getByRole('heading', { name: 'Key features' })).toBeInTheDocument();
});
