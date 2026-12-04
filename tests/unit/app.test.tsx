import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';

import { App } from '../../src/App';
import { filterProducts } from '../../src/filter-products';
import { PRODUCTS } from '../../src/products';

function names(list: { name: string }[]): string[] {
  return list.map((item) => item.name);
}

describe('State map 1 — filterProducts', () => {
  it('filters by name, case-insensitive and trimmed', () => {
    expect(names(filterProducts(PRODUCTS, '  react ', false))).toEqual([
      'React Handbook',
      'React Patterns',
      'Testing React Apps',
    ]);
  });

  it('keeps only products in stock when the flag is on', () => {
    expect(names(filterProducts(PRODUCTS, '', true))).toEqual([
      'React Handbook',
      'Vite Cookbook',
      'Testing React Apps',
    ]);
  });

  it('combines both filters and does not mutate the input', () => {
    const copy = [...PRODUCTS];
    expect(names(filterProducts(PRODUCTS, 'react', true))).toEqual(['React Handbook', 'Testing React Apps']);
    expect(PRODUCTS).toEqual(copy);
  });
});

describe('State map 1 — UI', () => {
  it('shows the counter for the search query', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search products' }), { target: { value: 'vite' } });

    expect(screen.getByText('Showing 1 of 5')).toBeInTheDocument();
    expect(within(screen.getByRole('list', { name: 'Products' })).getAllByRole('listitem')).toHaveLength(1);
  });

  it('reacts to the checkbox together with the query', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search products' }), { target: { value: 'react' } });
    fireEvent.click(screen.getByRole('checkbox', { name: 'In stock only' }));

    expect(screen.getByText('Showing 2 of 5')).toBeInTheDocument();
    expect(screen.queryByText('React Patterns')).not.toBeInTheDocument();
  });

  it('shows an empty message when nothing matches', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search products' }), { target: { value: 'angular' } });

    expect(screen.getByText('No products found')).toBeInTheDocument();
    expect(screen.getByText('Showing 0 of 5')).toBeInTheDocument();
  });

  it('resets both filters', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Search products' }), { target: { value: 'vite' } });
    fireEvent.click(screen.getByRole('checkbox', { name: 'In stock only' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));

    expect(screen.getByRole('textbox', { name: 'Search products' })).toHaveValue('');
    expect(screen.getByRole('checkbox', { name: 'In stock only' })).not.toBeChecked();
    expect(screen.getByText('Showing 5 of 5')).toBeInTheDocument();
  });
});

describe('State map 1 — source checks', () => {
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('does not sync derived data through useEffect', () => {
    expect(appSource).not.toMatch(/useEffect/);
  });

  it('keeps exactly two pieces of state', () => {
    expect(appSource.match(/useState[<(]/g) ?? []).toHaveLength(2);
  });
});
