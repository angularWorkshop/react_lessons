import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';
import { createStore } from 'jotai';

import { App } from '../../src/App';
import { changeFontSizeAtom, fontSizeAtom, resetSettingsAtom, themeAtom } from '../../src/settings-atoms';

beforeEach(() => {
  localStorage.clear();
});

describe('Jotai 2 — storage atoms', () => {
  it('uses defaults and saves changes as JSON', () => {
    const store = createStore();
    expect(store.get(themeAtom)).toBe('light');

    store.set(themeAtom, 'dark');

    expect(localStorage.getItem('settings:theme')).toBe('"dark"');
  });

  it('reads a saved value when the atom is used', () => {
    localStorage.setItem('settings:theme', '"dark"');
    localStorage.setItem('settings:font-size', '20');
    const store = createStore();
    // sub() mounts the atoms, as a component would
    store.sub(themeAtom, () => {});
    store.sub(fontSizeAtom, () => {});

    expect(store.get(themeAtom)).toBe('dark');
    expect(store.get(fontSizeAtom)).toBe(20);
  });

  it('keeps the font size within 12–24', () => {
    const store = createStore();

    store.set(changeFontSizeAtom, 100);
    expect(store.get(fontSizeAtom)).toBe(24);

    store.set(changeFontSizeAtom, -100);
    expect(store.get(fontSizeAtom)).toBe(12);
  });

  it('reset restores defaults and removes the keys', () => {
    const store = createStore();
    store.set(themeAtom, 'dark');
    store.set(changeFontSizeAtom, 4);

    store.set(resetSettingsAtom);

    expect(store.get(themeAtom)).toBe('light');
    expect(store.get(fontSizeAtom)).toBe(16);
    expect(localStorage.getItem('settings:theme')).toBeNull();
    expect(localStorage.getItem('settings:font-size')).toBeNull();
  });
});

describe('Jotai 2 — UI', () => {
  it('settings survive a "page reload" (remount)', () => {
    const first = render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));
    fireEvent.click(screen.getByRole('button', { name: 'A+' }));
    first.unmount();

    render(<App />);

    expect(screen.getByTestId('preview')).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByText('Font size: 18px')).toBeInTheDocument();
  });
});

describe('Jotai 2 — source checks', () => {
  const source = readFileSync(resolve(process.cwd(), 'src/settings-atoms.ts'), 'utf8');

  it('uses atomWithStorage with the expected keys', () => {
    expect(source).toMatch(/atomWithStorage(<Theme>)?\(\s*['"]settings:theme['"]/);
    expect(source).toMatch(/atomWithStorage(<number>)?\(\s*['"]settings:font-size['"]/);
  });
});
