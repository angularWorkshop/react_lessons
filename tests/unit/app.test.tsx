import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { App } from '../../src/App';

// Types into a controlled input without act(): act() would flush the deferred render
// before the test can look at the intermediate (stale) screen.
function typeOutsideAct(input: HTMLInputElement, value: string): void {
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setValue?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Topic 19.2 runtime', () => {
  it('renders the deferred search workspace', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Deferred search workspace' })).toBeInTheDocument();
    expect(screen.getByLabelText('Search 50k customers')).toBeInTheDocument();
  });

  it('filters the visible list after typing into the search field', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search 50k customers'), {
      target: { value: '420' },
    });

    expect(screen.getByText('Visible results for "420"')).toBeInTheDocument();
    expect(screen.getByText('Customer 00420')).toBeInTheDocument();
  });

  it('updates the input first and dims the stale list until the deferred query catches up', async () => {
    render(<App />);

    const actEnvironment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
    actEnvironment.IS_REACT_ACT_ENVIRONMENT = false;

    try {
      const input = screen.getByLabelText('Search 50k customers') as HTMLInputElement;
      const list = screen.getByRole('list', { name: 'Deferred search results' });

      typeOutsideAct(input, '420');

      expect(input).toHaveValue('420');
      expect(screen.queryByText('Customer 00420')).not.toBeInTheDocument();
      expect(Number(list.style.opacity)).toBeLessThan(1);

      await waitFor(() => {
        expect(screen.getByText('Customer 00420')).toBeInTheDocument();
      });
      expect(list.style.opacity === '' || Number(list.style.opacity) === 1).toBe(true);
    } finally {
      actEnvironment.IS_REACT_ACT_ENVIRONMENT = true;
    }
  });
});

describe('Topic 19.2 source checks', () => {
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('derives a deferred query with useDeferredValue', () => {
    expect(appSource).toMatch(/useDeferredValue\(\s*query\s*\)/);
  });
});
