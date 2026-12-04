// An in-memory "backend" with a small delay. Tests use `calls` to see how often the server was hit.

export interface Note {
  id: number;
  text: string;
}

const INITIAL: Note[] = [
  { id: 1, text: 'Buy milk' },
  { id: 2, text: 'Read RTK Query docs' },
];

let notes: Note[] = [...INITIAL];
let nextId = 3;

export const calls = { list: 0, add: 0, remove: 0 };

function delay(ms = 20): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const fakeServer = {
  async list(): Promise<Note[]> {
    calls.list += 1;
    await delay();
    return [...notes];
  },
  async add(text: string): Promise<Note> {
    calls.add += 1;
    await delay();
    const note = { id: nextId++, text };
    notes = [...notes, note];
    return note;
  },
  async remove(id: number): Promise<void> {
    calls.remove += 1;
    await delay();
    notes = notes.filter((note) => note.id !== id);
  },
  reset(): void {
    notes = [...INITIAL];
    nextId = 3;
    calls.list = 0;
    calls.add = 0;
    calls.remove = 0;
  },
};
