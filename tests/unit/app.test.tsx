import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';
import { StrictMode } from 'react';

import { App } from '../../src/App';

function readCards(): { current: string | null; previous: string | null } {
  const currentCard = screen.getByText('Current value').parentElement;
  const previousCard = screen.getByText('Previous value').parentElement;

  return {
    current: currentCard?.querySelector('strong')?.textContent ?? null,
    previous: previousCard?.querySelector('strong')?.textContent ?? null,
  };
}

describe('Topic 8.2 runtime', () => {
  it('renders current and previous values', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'usePrevious hook' })).toBeInTheDocument();
    const previousCard = screen.getByText('Previous value').parentElement;

    expect(screen.getByText('Current value')).toBeInTheDocument();
    expect(previousCard).not.toBeNull();
    expect(within(previousCard as HTMLElement).getByText('none')).toBeInTheDocument();
  });

  it('shows the previous counter value after an update', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Increase' }));

    const currentCard = screen.getByText('Current value').parentElement;
    const previousCard = screen.getByText('Previous value').parentElement;

    expect(currentCard).not.toBeNull();
    expect(previousCard).not.toBeNull();
    expect(within(currentCard as HTMLElement).getByText('6')).toBeInTheDocument();
    expect(within(previousCard as HTMLElement).getByText('5')).toBeInTheDocument();
  });

  it('keeps the previous value correct in StrictMode, as in main.tsx', () => {
    render(
      <StrictMode>
        <App />
      </StrictMode>,
    );

    expect(readCards()).toEqual({ current: '5', previous: 'none' });

    fireEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(readCards()).toEqual({ current: '6', previous: '5' });

    fireEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(readCards()).toEqual({ current: '7', previous: '6' });

    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    expect(readCards()).toEqual({ current: '6', previous: '7' });
  });
});

describe('Topic 8.2 source checks', () => {
  const hookSource = readFileSync(
    resolve(process.cwd(), 'src/hooks/usePrevious.ts'),
    'utf8',
  );

  it('declares a generic usePrevious<T>(value: T): T | undefined hook', () => {
    expect(hookSource).toMatch(
      /export function usePrevious<T>\(value: T\): T \| undefined/,
    );
  });

  it('stores the value in a ref instead of state', () => {
    expect(hookSource).toMatch(/useRef\b/);
    expect(hookSource).not.toMatch(/useState/);
  });
});
