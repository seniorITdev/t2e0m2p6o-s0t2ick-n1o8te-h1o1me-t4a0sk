import type { StickyNoteData, NotesAction } from "../types";

/**
 * Reducer managing the complete notes collection.
 * Each action returns a new array — no in-place mutations.
 */
export function notesReducer(
  state: StickyNoteData[],
  action: NotesAction
): StickyNoteData[] {
  switch (action.type) {
    case "LOAD":
      return action.notes;

    case "ADD": {
      const maxZ = state.reduce((m, n) => Math.max(m, n.zIndex), 0);
      return [...state, { ...action.note, zIndex: maxZ + 1 }];
    }

    case "UPDATE":
      return state.map((n) =>
        n.id === action.note.id ? { ...n, ...action.note } : n
      );

    case "DELETE":
      return state.filter((n) => n.id !== action.id);

    case "BRING_FRONT": {
      const maxZ = state.reduce((m, n) => Math.max(m, n.zIndex), 0);
      return state.map((n) =>
        n.id === action.id ? { ...n, zIndex: maxZ + 1 } : n
      );
    }

    default:
      return state;
  }
}
