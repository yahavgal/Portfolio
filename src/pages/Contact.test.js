import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { theme } from '../themes';
import Contact from './Contact';

function renderForm() {
  render(<ThemeProvider theme={theme}><Contact /></ThemeProvider>);
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: ' Alex ' } });
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText('Your message'), { target: { value: ' A project idea ' } });
}

beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => { jest.restoreAllMocks(); });

test('sends to the same-origin API, prevents duplicate submits, and confirms success', async () => {
  let resolveRequest;
  global.fetch.mockImplementation(() => new Promise((resolve) => { resolveRequest = resolve; }));
  renderForm();
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button', { name: /Sending/ })).toBeDisabled();
  expect(fetch.mock.calls[0][0]).toBe('/api/contact');
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ name: 'Alex', email: 'alex@example.com', message: 'A project idea', website: '' });
  await act(async () => resolveRequest({ ok: true, json: async () => ({ success: true }) }));
  expect(await screen.findByRole('status')).toHaveTextContent('Message sent.');
  fireEvent.click(screen.getByRole('button', { name: 'Send another message' }));
  expect(await screen.findByLabelText('Your name')).toHaveValue('');
});

test('HTTP failures retain the message and let the visitor retry', async () => {
  global.fetch.mockResolvedValue({ ok: false, json: async () => ({ success: false, message: 'Please try again.' }) });
  renderForm();
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Please try again.');
  expect(screen.getByLabelText('Your message')).toHaveValue(' A project idea ');
  expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('HTML or malformed server responses do not display success', async () => {
  global.fetch.mockResolvedValue({ ok: true, json: async () => { throw new Error('Unexpected token <'); } });
  renderForm();
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to send');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('network failure is visible and preserves the form', async () => {
  global.fetch.mockRejectedValue(new TypeError('Failed to fetch'));
  renderForm();
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Check your connection');
  expect(screen.getByLabelText('Email address')).toHaveValue('alex@example.com');
});

test('whitespace-only messages are blocked before any network request', async () => {
  renderForm();
  fireEvent.change(screen.getByLabelText('Your message'), { target: { value: '   ' } });
  fireEvent.submit(screen.getByRole('form', { name: 'Contact Yahav' }));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Please enter'));
  expect(fetch).not.toHaveBeenCalled();
});
