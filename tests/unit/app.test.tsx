import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { App } from '../../src/App';
import {
  getSocketLifecycleEvents,
  resetSocketLifecycleEvents,
} from '../../src/socket';

describe('Topic 7.2 runtime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetSocketLifecycleEvents();
  });

  afterEach(() => {
    vi.useRealTimers();
    resetSocketLifecycleEvents();
  });

  it('renders the socket shell and receives messages', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'WebSocket subscription' })).toBeInTheDocument();
    expect(screen.getByText('connect:wss://alpha.edutec.dev')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Ping from wss://alpha.edutec.dev')).toBeInTheDocument();
  });

  it('shows repeated pings without React key warnings', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      render(<App />);

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      const messages = within(screen.getByLabelText('Messages'));
      expect(messages.getAllByText('Ping from wss://alpha.edutec.dev')).toHaveLength(3);

      const keyWarnings = errorSpy.mock.calls
        .map((call) => call.map(String).join(' '))
        .filter((message) => message.includes('key'));
      expect(keyWarnings).toEqual([]);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('reconnects when the URL changes', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('combobox', { name: 'Socket URL' }), {
      target: { value: 'wss://beta.edutec.dev' },
    });

    expect(getSocketLifecycleEvents()).toEqual([
      'connect:wss://alpha.edutec.dev',
      'disconnect:wss://alpha.edutec.dev',
      'connect:wss://beta.edutec.dev',
    ]);

    const log = within(screen.getByLabelText('Lifecycle log'));
    expect(log.getByText('disconnect:wss://alpha.edutec.dev')).toBeInTheDocument();
    expect(log.getByText('connect:wss://beta.edutec.dev')).toBeInTheDocument();
  });

  it('disconnects on unmount', () => {
    const { unmount } = render(<App />);

    unmount();

    expect(getSocketLifecycleEvents()).toContain('disconnect:wss://alpha.edutec.dev');
  });
});
