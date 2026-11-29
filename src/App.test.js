import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

const visit = (path) => {
  window.history.replaceState({}, '', path);
  return render(<App />);
};

beforeEach(() => {
  window.scrollTo = jest.fn();
});

test('the home page introduces Yahav and leads to his work', async () => {
  visit('/');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Code meets intuition.');
  expect(screen.getByText('designer who codes')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'See my work' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Selected work' })).toBeInTheDocument();
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
});

test('a project opens as a case study with its own address, and Escape returns to the list', async () => {
  visit('/projects');
  const card = screen.getByRole('link', { name: 'Shrine: open the case study' });
  card.focus();
  fireEvent.click(card);

  const dialog = await screen.findByRole('dialog', { name: 'Shrine' });
  expect(window.location.pathname).toBe('/projects/shrine');
  expect(document.title).toBe('Shrine — Yahav Gal');
  expect(within(dialog).getByRole('heading', { name: 'The problem' })).toBeInTheDocument();
  expect(within(dialog).getByRole('link', { name: /Open the prototype/ })).toHaveAttribute(
    'href',
    expect.stringContaining('figma.com/proto'),
  );
  expect(within(dialog).getAllByRole('button', { name: /^Enlarge the .+ screen$/ })).toHaveLength(7);

  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(window.location.pathname).toBe('/projects');
  await waitFor(() => expect(card).toHaveFocus());
});

test('Synapse stays a development overview, with no screens', async () => {
  visit('/projects/synapse');
  const dialog = await screen.findByRole('dialog', { name: 'Synapse' });
  expect(within(dialog).getByText('In development')).toBeInTheDocument();
  expect(within(dialog).getByRole('heading', { name: 'What I’ve built' })).toBeInTheDocument();
  expect(within(dialog).queryByRole('heading', { name: /Screens|The problem/ })).not.toBeInTheDocument();
  expect(within(dialog).queryByRole('button', { name: /Enlarge/ })).not.toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: 'All projects' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(window.location.pathname).toBe('/projects');
});

test('an enlarged screen steps with the arrow keys and closes without closing the case study', async () => {
  visit('/projects/shrine');
  const dialog = await screen.findByRole('dialog', { name: 'Shrine' });

  fireEvent.click(within(dialog).getByRole('button', { name: 'Enlarge the Home screen' }));
  const viewer = await screen.findByRole('dialog', { name: 'Shrine screen: Home' });
  fireEvent.keyDown(viewer, { key: 'ArrowRight' });
  expect(await screen.findByRole('dialog', { name: 'Shrine screen: Morning routine' })).toBeInTheDocument();

  fireEvent.keyDown(screen.getByRole('dialog', { name: /Shrine screen/ }), { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog', { name: /Shrine screen/ })).not.toBeInTheDocument());
  expect(screen.getByRole('dialog', { name: 'Shrine' })).toBeInTheDocument();
});

test('the About page offers the CV and tells the story so far', () => {
  visit('/about');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Yahav.');
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download', 'Yahav-Gal-CV.pdf');
  expect(screen.getByRole('heading', { name: 'What I work with' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Bakery Manager/ })).toBeInTheDocument();
});

test('unknown addresses are handled', async () => {
  const { unmount } = visit('/nowhere');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('This page doesn’t exist.');
  unmount();

  visit('/projects/nowhere');
  await waitFor(() => expect(window.location.pathname).toBe('/projects'));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
