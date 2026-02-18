import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
  type Dispatch,
} from "react";
import type { StickyNoteData, NotesAction, NoteColor } from "../types";
import { notesReducer } from "./notesReducer";
import { notesApi } from "../api/notesApi";
import {
  loadFromStorage,
  saveToStorage,
  generateId,
  DEFAULT_NOTE_WIDTH,
  DEFAULT_NOTE_HEIGHT,
  TRASH_ZONE_HEIGHT,
} from "../utils";

interface NotesContextValue {
  notes: StickyNoteData[];
  dispatch: Dispatch<NotesAction>;
  apiStatus: string | null;
  createNote: (
    x: number,
    y: number,
    width: number,
    height: number,
    color: NoteColor
  ) => void;
  quickAdd: (color: NoteColor) => void;
}

const NotesContext = createContext<NotesContextValue | null>(null);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, dispatch] = useReducer(notesReducer, []);
  const [loaded, setLoaded] = useState(false);
  const [apiStatus, setApiStatus] = useState<string | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();

  // Load persisted notes on mount and sync to mock API
  useEffect(() => {
    const stored = loadFromStorage();
    if (stored && stored.length > 0) {
      dispatch({ type: "LOAD", notes: stored });
      notesApi.saveAll(stored).then(() => {
        setApiStatus("synced");
        setTimeout(() => setApiStatus(null), 1500);
      });
    }
    setLoaded(true);
  }, []);

  // Debounced persistence to localStorage on every state change
  useEffect(() => {
    if (!loaded) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveToStorage(notes), 300);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [notes, loaded]);

  const createNote = useCallback(
    (x: number, y: number, width: number, height: number, color: NoteColor) => {
      const note: StickyNoteData = {
        id: generateId(),
        x,
        y,
        width,
        height,
        text: "",
        color,
        zIndex: 0,
      };
      dispatch({ type: "ADD", note });
      notesApi.create(note).then(() => {
        setApiStatus("saved");
        setTimeout(() => setApiStatus(null), 1200);
      });
    },
    []
  );

  const quickAdd = useCallback(
    (color: NoteColor) => {
      const maxX = Math.max(200, window.innerWidth - DEFAULT_NOTE_WIDTH - 60);
      const maxY = Math.max(
        100,
        window.innerHeight - DEFAULT_NOTE_HEIGHT - TRASH_ZONE_HEIGHT - 80
      );
      const x = 40 + Math.random() * (maxX - 40);
      const y = 70 + Math.random() * (maxY - 70);
      createNote(x, y, DEFAULT_NOTE_WIDTH, DEFAULT_NOTE_HEIGHT, color);
    },
    [createNote]
  );

  return (
    <NotesContext.Provider
      value={{ notes, dispatch, apiStatus, createNote, quickAdd }}
    >
      {children}
    </NotesContext.Provider>
  );
}

/** Typed convenience hook — throws if used outside the provider. */
export function useNotes(): NotesContextValue {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}
