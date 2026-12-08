import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { App } from '../../src/App';

// Types into a controlled input without act(): act() would finish the transition
// before the test can look at the intermediate (pending) render.
function typeOutsideAct(input: HTMLInputElement, value: string): void {
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setValue?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

async function withoutActEnvironment(run: () => Promise<void>): Promise<void> {
  const actEnvironment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
  actEnvironment.IS_REACT_ACT_ENVIRONMENT = false;

  try {
    await run();
  } finally {
    actEnvironment.IS_REACT_ACT_ENVIRONMENT = true;
  }
}

describe('Topic 19.1 runtime', () => {
  it('renders the transition search workspace with the slow results list', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Transition search workspace' })).toBeInTheDocument();
    expect(screen.getByLabelText('Search 50k products')).toBeInTheDocument();
    expect(screen.getByText('Trending inventory')).toBeInTheDocument();

    const list = screen.getByRole('list', { name: 'Search results' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(200);
    expect(screen.getByText('200 visible cards')).toBeInTheDocument();
  });

  it('filters the catalog after typing into the search field', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Search 50k products'), {
      target: { value: '4999' },
    });

    expect(screen.getByText('Results for "4999"')).toBeInTheDocument();
    expect(screen.getByText('Product 04999')).toBeInTheDocument();
    expect(screen.getByText('15 visible cards')).toBeInTheDocument();
  });

  it('updates the input at once and keeps the old list with a pending label', async () => {
    render(<App />);

    await withoutActEnvironment(async () => {
      const input = screen.getByLabelText('Search 50k products') as HTMLInputElement;

      typeOutsideAct(input, '4999');

      expect(input).toHaveValue('4999');
      expect(screen.getByText('Updating results...')).toBeInTheDocument();
      expect(screen.queryByText('Results for "4999"')).not.toBeInTheDocument();
      expect(screen.getByText('Product 00001')).toBeInTheDocument();
      expect(screen.getByText('200 visible cards')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Results for "4999"')).toBeInTheDocument();
      });
      expect(screen.queryByText('Updating results...')).not.toBeInTheDocument();
      expect(screen.getByText('Product 04999')).toBeInTheDocument();
      expect(screen.queryByText('Product 00001')).not.toBeInTheDocument();
      expect(screen.getByText('15 visible cards')).toBeInTheDocument();
    });
  });

  it('keeps the field responsive while several letters arrive before the list catches up', async () => {
    render(<App />);

    await withoutActEnvironment(async () => {
      const input = screen.getByLabelText('Search 50k products') as HTMLInputElement;

      typeOutsideAct(input, '4');
      typeOutsideAct(input, '49');
      typeOutsideAct(input, '499');

      expect(input).toHaveValue('499');
      expect(screen.getByText('Updating results...')).toBeInTheDocument();
      expect(screen.getByText('Product 00001')).toBeInTheDocument();

      await waitFor(() => {
        expect(screen.getByText('Results for "499"')).toBeInTheDocument();
      });
      expect(screen.queryByText('Updating results...')).not.toBeInTheDocument();
      expect(screen.getByText('Product 00499')).toBeInTheDocument();
    });
  });
});
