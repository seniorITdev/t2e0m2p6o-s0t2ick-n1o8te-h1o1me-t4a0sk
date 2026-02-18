import type { StickyNoteData } from "../types";
import { STORAGE_KEY } from "./constants";

let idCounter = Date.now();

/** Generates a unique note ID based on an incrementing counter. */
export function generateId(): string {
  return `note-${idCounter++}`;
}

/** Attempts to load notes from localStorage. Returns null on failure. */
export function loadFromStorage(): StickyNoteData[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as StickyNoteData[];
    }
  } catch {
    // Silently ignore corrupt data
  }
  return null;
}

/** Persists notes to localStorage. Fails silently if quota is exceeded. */
export function saveToStorage(notes: StickyNoteData[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Silently ignore storage errors
  }
}
