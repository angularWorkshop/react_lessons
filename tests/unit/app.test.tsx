import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { App } from '../../src/App';
import { productKeys } from '../../src/api/product-keys';
import { calls, resetCalls } from '../../src/api/products';

beforeEach(() => {
  resetCalls();
});

async function renderLoaded() {
  render(<App />);
  await screen.findByText('Clean Code');
}

describe('Server state 1 — query key factory', () => {
  it('builds keys from general to specific', () => {
    expect(productKeys.all).toEqual(['products']);
    expect(productKeys.list('books')).toEqual(['products', 'list', { category: 'books' }]);
  });
});

describe('Server state 1 — cache', () => {
  it('loads a separate list per category', async () => {
    await renderLoaded();

    fireEvent.click(screen.getByRole('button', { name: 'games' }));

    await waitFor(() => expect(screen.queryByText('Clean Code')).not.toBeInTheDocument());
    expect(screen.getByText('Chess')).toBeInTheDocument();
  });

  it('keeps the previous list visible while the next one loads', async () => {
    await renderLoaded();

    fireEvent.click(screen.getByRole('button', { name: 'books' }));

    expect(screen.getByText('Updating…')).toBeInTheDocument();
    expect(screen.getByText('Chess')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Updating…')).not.toBeInTheDocument());
  });

  it('does not refetch a fresh category', async () => {
    await renderLoaded();

    fireEvent.click(screen.getByRole('button', { name: 'books' }));
    await waitFor(() => expect(screen.queryByText('Chess')).not.toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'all' }));
    await screen.findByText('Chess');

    expect(calls).toEqual(['all', 'books']);
  });

  it('Refresh invalidates product queries', async () => {
    await renderLoaded();

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    await waitFor(() => expect(calls).toEqual(['all', 'all']));
  });
});
