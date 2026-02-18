import { useCallback, useRef, type CSSProperties } from "react";
import type { AppMode, NoteColor } from "../types";
import { useNotes } from "../store";
import { DEFAULT_NOTE_WIDTH, DEFAULT_NOTE_HEIGHT } from "../utils";
import { StickyNote } from "./StickyNote";
import { CreationOverlay } from "./CreationOverlay";

interface Props {
  mode: AppMode;
  selectedColor: NoteColor;
  onNoteCreated: () => void;
  onOverTrashChange: (isOver: boolean) => void;
}

const boardStyle: CSSProperties = {
  position: "absolute",
  top: 52,
  left: 0,
  right: 0,
  bottom: 0,
  background: `
    radial-gradient(circle at 20% 30%, rgba(255,249,196,0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(225,245,254,0.15) 0%, transparent 50%),
    linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)
  `,
};

const dotGridStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
  pointerEvents: "none",
};

export function Board({ mode, selectedColor, onNoteCreated, onOverTrashChange }: Props) {
  const { notes, createNote } = useNotes();
  const boardRef = useRef<HTMLDivElement>(null);

  const handleBoardDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target !== boardRef.current) return;
      const rect = boardRef.current.getBoundingClientRect();
      createNote(
        e.clientX - rect.left,
        e.clientY - rect.top,
        DEFAULT_NOTE_WIDTH,
        DEFAULT_NOTE_HEIGHT,
        selectedColor
      );
    },
    [createNote, selectedColor]
  );

  const handleDrawCreated = useCallback(
    (x: number, y: number, width: number, height: number) => {
      createNote(x, y, width, height, selectedColor);
      onNoteCreated();
    },
    [createNote, selectedColor, onNoteCreated]
  );

  return (
    <div ref={boardRef} style={boardStyle} onDoubleClick={handleBoardDoubleClick}>
      <div style={dotGridStyle} />

      {/* Empty state */}
      {notes.length === 0 && mode === "normal" && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            color: "#bbb",
            pointerEvents: "none",
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            style={{ margin: "0 auto 12px", display: "block", opacity: 0.4 }}
          >
            <rect x="6" y="6" width="36" height="36" rx="3" stroke="#bbb" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="24" y1="16" x2="24" y2="32" stroke="#bbb" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="24" x2="32" y2="24" stroke="#bbb" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
            No notes yet
          </div>
          <div style={{ fontSize: 13, marginTop: 6, fontFamily: "'DM Sans', sans-serif" }}>
            Double-click the board, use <strong>Quick Add</strong>, or <strong>Draw</strong> to create a note
          </div>
        </div>
      )}

      {mode === "draw" && <CreationOverlay onCreated={handleDrawCreated} />}

      {notes.map((note) => (
        <StickyNote key={note.id} note={note} onOverTrashChange={onOverTrashChange} />
      ))}
    </div>
  );
}
