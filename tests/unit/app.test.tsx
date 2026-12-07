import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { App } from '../../src/App';

// Types into a controlled input without act(): act() would finish the transition
// before the test can look at the intermediate (pending) render.
function typeOutsideAct(input: HTMLInputElement, value: string): void {
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setValue?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Topic 19.1 runtime', () => {
  it('renders the transition search workspace', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Transition search workspace' })).toBeInTheDocument();
    expect(screen.getByLabelText('Search 50k products')).toBeInTheDocument();
    expect(screen.getByText('Trending inventory')).toBeInTheDocument();
  });

  it('filters the catalog after typing into the search field', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search 50k products'), {
      target: { value: '4999' },
    });

    expect(screen.getByText('Results for "4999"')).toBeInTheDocument();
    expect(screen.getByText('Product 04999')).toBeInTheDocument();
  });

  it('updates the input first and shows a pending label until the list catches up', async () => {
    render(<App />);

    const actEnvironment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
    actEnvironment.IS_REACT_ACT_ENVIRONMENT = false;

    try {
      const input = screen.getByLabelText('Search 50k products') as HTMLInputElement;

      typeOutsideAct(input, '4999');

      expect(input).toHaveValue('4999');
      expect(screen.getByText('Updating results...')).toBeInTheDocument();
      expect(screen.queryByText('Results for "4999"')).not.toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Results for "4999"')).toBeInTheDocument();
      });
      expect(screen.queryByText('Updating results...')).not.toBeInTheDocument();
    } finally {
      actEnvironment.IS_REACT_ACT_ENVIRONMENT = true;
    }
  });
});

describe('Topic 19.1 source checks', () => {
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('uses useTransition to mark the list update as low priority', () => {
    expect(appSource).toMatch(/useTransition\(\)/);
    expect(appSource).toMatch(/startTransition\(/);
  });
});
