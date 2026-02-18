/** Supported note color names. */
export type NoteColor = "Yellow" | "Pink" | "Blue" | "Green" | "Orange" | "Purple";

/** Color theme with background, border and shadow values. */
export interface ColorTheme {
  name: NoteColor;
  bg: string;
  border: string;
  shadow: string;
}

/** Data model for a single sticky note. */
export interface StickyNoteData {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  color: NoteColor;
  zIndex: number;
}

/** Position coordinates. */
export interface Position {
  x: number;
  y: number;
}

/** Size dimensions. */
export interface Size {
  width: number;
  height: number;
}

/** Application interaction mode. */
export type AppMode = "normal" | "draw";

/** Possible actions dispatched to the notes reducer. */
export type NotesAction =
  | { type: "LOAD"; notes: StickyNoteData[] }
  | { type: "ADD"; note: StickyNoteData }
  | { type: "UPDATE"; note: StickyNoteData }
  | { type: "DELETE"; id: string }
  | { type: "BRING_FRONT"; id: string };
