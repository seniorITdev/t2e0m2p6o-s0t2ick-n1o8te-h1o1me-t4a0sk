import type { StickyNoteData } from "../types";

/**
 * Simulated network delay (150–350ms) to mimic real API behaviour.
 * All API methods are async to match a real REST interface.
 */
function mockDelay(): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(resolve, 150 + Math.random() * 200)
  );
}

/** In-memory store acting as the server-side database. */
let store: StickyNoteData[] = [];

export const notesApi = {
  async fetchAll(): Promise<StickyNoteData[]> {
    await mockDelay();
    return [...store];
  },

  async create(note: StickyNoteData): Promise<StickyNoteData> {
    await mockDelay();
    store = [...store, note];
    return note;
  },

  async update(note: StickyNoteData): Promise<StickyNoteData> {
    await mockDelay();
    store = store.map((n) => (n.id === note.id ? note : n));
    return note;
  },

  async remove(id: string): Promise<string> {
    await mockDelay();
    store = store.filter((n) => n.id !== id);
    return id;
  },

  async saveAll(notes: StickyNoteData[]): Promise<StickyNoteData[]> {
    await mockDelay();
    store = [...notes];
    return notes;
  },
};
