import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { App } from '../../src/App';

function send(text: string): void {
  fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
}

function items(): HTMLElement[] {
  return within(screen.getByRole('list', { name: 'Messages' })).getAllByRole('listitem');
}

describe('Server state 2 — useOptimistic', () => {
  it('renders the initial messages', () => {
    render(<App />);

    expect(items()).toHaveLength(2);
  });

  it('shows the message immediately with a pending label', async () => {
    render(<App />);

    send('Hello');

    // the server needs 150 ms; the message must be there long before that
    await waitFor(() => expect(screen.getByText('Hello')).toBeInTheDocument(), { timeout: 100 });
    expect(screen.getByText('Sending…')).toBeInTheDocument();
  });

  it('keeps the confirmed message without the pending label', async () => {
    render(<App />);

    send('Confirmed');

    await waitFor(() => expect(screen.queryByText('Sending…')).not.toBeInTheDocument());
    expect(screen.getByText('Confirmed')).toBeInTheDocument();
    expect(items()).toHaveLength(3);
  });

  it('rolls back and shows an error when the server fails', async () => {
    render(<App />);

    send('please fail');

    await waitFor(() => expect(screen.getByText('please fail')).toBeInTheDocument(), { timeout: 100 });
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not send: server is unavailable');
    expect(screen.queryByText('please fail')).not.toBeInTheDocument();
    expect(items()).toHaveLength(2);
  });

  it('does not send empty messages', async () => {
    render(<App />);

    send('   ');

    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(items()).toHaveLength(2);
  });
});

describe('Server state 2 — source checks', () => {
  const source = readFileSync(resolve(process.cwd(), 'src/Chat.tsx'), 'utf8');

  it('uses useOptimistic and a form action', () => {
    expect(source).toMatch(/useOptimistic\(/);
    expect(source).toMatch(/<form[^>]*\saction=\{/);
    expect(source).not.toMatch(/onSubmit=/);
  });
});
