import { useState, type FormEvent, type ReactElement } from 'react';
import { Provider } from 'react-redux';

import { makeStore } from './app/store';
import { useAddNoteMutation, useDeleteNoteMutation, useGetNotesQuery } from './services/notes-api';

export function NotesCounter(): ReactElement {
  // Same endpoint + same args = same cache entry: no second request.
  const { data } = useGetNotesQuery();
  return <p className="muted">Total notes: {data?.length ?? 0}</p>;
}

export function NotesList(): ReactElement {
  const { data: notes, isLoading } = useGetNotesQuery();
  const [addNote, { isLoading: isAdding }] = useAddNoteMutation();
  const [deleteNote] = useDeleteNoteMutation();
  const [draft, setDraft] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!draft.trim()) return;
    await addNote(draft.trim());
    setDraft('');
  }

  if (isLoading) return <p>Loading…</p>;

  return (
    <section>
      <form className="row" onSubmit={handleSubmit}>
        <input aria-label="Note" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit" disabled={isAdding}>
          Add note
        </button>
      </form>
      <ul aria-label="Notes">
        {notes?.map((note) => (
          <li key={note.id}>
            {note.text}{' '}
            <button type="button" aria-label={`Delete ${note.text}`} onClick={() => void deleteNote(note.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function App(): ReactElement {
  const [store] = useState(makeStore);

  return (
    <Provider store={store}>
      <main className="page">
        <h1>RTK Query notes</h1>
        <NotesCounter />
        <NotesList />
      </main>
    </Provider>
  );
}
