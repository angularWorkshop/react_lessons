import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { App } from '../../src/App';

describe('Topic 15.1 runtime', () => {
  it('renders the fetch shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'useFetch with request races' })).toBeInTheDocument();
  });

  it('prevents stale slow requests from overwriting the fast response', async () => {
    const abortSpy = vi.spyOn(AbortController.prototype, 'abort');

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Load slow profile' }));
    fireEvent.click(screen.getByRole('button', { name: 'Load fast profile' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Grace Hopper' })).toBeInTheDocument();
    });

    // the slow request answers after 90 ms: wait longer and check it did not win
    await act(async () => {
      await new Promise((resolveWait) => setTimeout(resolveWait, 200));
    });

    expect(screen.getByRole('heading', { name: 'Grace Hopper' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Ada Lovelace' })).not.toBeInTheDocument();
    expect(abortSpy).toHaveBeenCalled();

    abortSpy.mockRestore();
  });
});

describe('Topic 15.1 source checks', () => {
  const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

  it('creates AbortController inside the effect', () => {
    expect(appSource).toMatch(/const controller = new AbortController\(\)/);
    expect(appSource).toMatch(/fetchUserProfile\(\s*url,\s*controller\.signal\s*\)/);
  });

  it('aborts the previous request in cleanup', () => {
    expect(appSource).toMatch(/return\s*\(\)(:\s*void)?\s*=>\s*\{?\s*controller\.abort\(\)/);
  });
});
