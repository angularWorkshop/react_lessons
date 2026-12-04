import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { authHeaders, handleUnauthorized } from '../../src/api/client';
import { App } from '../../src/App';
import { useAppStore } from '../../src/store/app-store';

beforeEach(() => {
  act(() => {
    useAppStore.setState(useAppStore.getInitialState(), true);
  });
});

const store = () => useAppStore.getState();

describe('Zustand 2 — slices', () => {
  it('login stores the user and a token', () => {
    act(() => store().login('Ann'));

    expect(store().user).toEqual({ name: 'Ann' });
    expect(store().token).toBe('token-ann');
  });

  it('cart ignores duplicates', () => {
    act(() => {
      store().addToCart('mouse');
      store().addToCart('mouse');
      store().addToCart('keyboard');
    });

    expect(store().cartIds).toEqual(['mouse', 'keyboard']);
  });

  it('logout clears the session and the cart', () => {
    act(() => {
      store().login('Ann');
      store().addToCart('mouse');
      store().logout();
    });

    expect(store().user).toBeNull();
    expect(store().token).toBeNull();
    expect(store().cartIds).toEqual([]);
  });
});

describe('Zustand 2 — store outside React', () => {
  it('authHeaders reads the current token', () => {
    expect(authHeaders()).toEqual({});

    act(() => store().login('Bob'));

    expect(authHeaders()).toEqual({ Authorization: 'Bearer token-bob' });
  });

  it('handleUnauthorized logs out only on 401', () => {
    act(() => store().login('Bob'));

    act(() => handleUnauthorized(500));
    expect(store().user).not.toBeNull();

    act(() => handleUnauthorized(401));
    expect(store().user).toBeNull();
  });
});

describe('Zustand 2 — UI', () => {
  it('signs in, fills the cart and is logged out by a 401', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: 'Ann' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('Signed in as Ann')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add mouse' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add monitor' }));
    expect(screen.getByText('Cart: 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Simulate 401' }));
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(store().cartIds).toEqual([]);
  });
});

describe('Zustand 2 — source checks', () => {
  const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');

  it('combines typed slices', () => {
    const storeSource = read('src/store/app-store.ts');
    expect(storeSource).toMatch(/\.\.\.createSessionSlice\(/);
    expect(storeSource).toMatch(/\.\.\.createCartSlice\(/);
  });

  it('api client uses getState instead of hooks', () => {
    const clientSource = read('src/api/client.ts');
    expect(clientSource).toMatch(/useAppStore\.getState\(\)/);
    expect(clientSource).not.toMatch(/useAppStore\(/);
  });
});
