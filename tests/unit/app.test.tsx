import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { App } from '../../src/App';
import { makeStore } from '../../src/app/store';
import { calls, fakeServer } from '../../src/server/fake-server';
import { notesApi } from '../../src/services/notes-api';

beforeEach(() => {
  fakeServer.reset();
});

describe('Redux Toolkit 2 — RTK Query', () => {
  it('loads the list through the query', async () => {
    render(<App />);

    expect(screen.getByText('Loading…')).toBeInTheDocument();
    expect(await screen.findByText(/Buy milk/)).toBeInTheDocument();
    expect(screen.getByText('Total notes: 2')).toBeInTheDocument();
  });

  it('shares one cache entry between components', async () => {
    render(<App />);

    await screen.findByText(/Buy milk/);

    expect(calls.list).toBe(1);
  });

  it('adding a note saves it and refetches the list', async () => {
    render(<App />);
    await screen.findByText(/Buy milk/);

    fireEvent.change(screen.getByRole('textbox', { name: 'Note' }), { target: { value: 'Learn tags' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add note' }));

    expect(await screen.findByText(/Learn tags/)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Total notes: 3')).toBeInTheDocument());
    expect(calls.add).toBe(1);
    expect(calls.list).toBe(2);
  });

  it('deleting a note refetches the list', async () => {
    render(<App />);
    await screen.findByText(/Buy milk/);

    fireEvent.click(screen.getByRole('button', { name: 'Delete Buy milk' }));

    await waitFor(() => expect(screen.queryByText(/Buy milk/)).not.toBeInTheDocument());
    expect(calls.remove).toBe(1);
  });

  it('works without React too: the cache lives in the Redux store', async () => {
    const store = makeStore();

    const result = await store.dispatch(notesApi.endpoints.getNotes.initiate());

    expect(result.data).toHaveLength(2);
    expect(notesApi.endpoints.getNotes.select()(store.getState()).status).toBe('fulfilled');
  });
});

describe('Redux Toolkit 2 — source checks', () => {
  const apiSource = readFileSync(resolve(process.cwd(), 'src/services/notes-api.ts'), 'utf8');

  it('declares tags for the cache', () => {
    expect(apiSource).toMatch(/tagTypes:\s*\[\s*['"]Note['"]\s*\]/);
    expect(apiSource).toMatch(/providesTags/);
    expect(apiSource.match(/invalidatesTags/g) ?? []).toHaveLength(2);
  });
});
