import { useState, useCallback, useRef, type CSSProperties } from "react";
import type { StickyNoteData, NoteColor } from "../types";
import { useNotes } from "../store";
import { useDrag } from "../hooks";
import { notesApi } from "../api/notesApi";
import {
  NOTE_COLORS,
  MIN_NOTE_WIDTH,
  MIN_NOTE_HEIGHT,
  TRASH_ZONE_HEIGHT,
} from "../utils";

interface Props {
  note: StickyNoteData;
  onOverTrashChange: (isOver: boolean) => void;
}

interface MovePayload {
  startX: number;
  startY: number;
}

interface ResizePayload {
  startW: number;
  startH: number;
}

export function StickyNote({ note, onOverTrashChange }: Props) {
  const { dispatch } = useNotes();
  const [localPos, setLocalPos] = useState<{ x: number; y: number } | null>(null);
  const [localSize, setLocalSize] = useState<{ width: number; height: number } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [overTrash, setOverTrash] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  const color = NOTE_COLORS.find((c) => c.name === note.color) ?? NOTE_COLORS[0];

  const bringFront = useCallback(() => {
    dispatch({ type: "BRING_FRONT", id: note.id });
  }, [dispatch, note.id]);

  const isOverTrash = useCallback(
    (clientY: number) => clientY > window.innerHeight - TRASH_ZONE_HEIGHT,
    []
  );

  // ---- Move logic ----
  const onMoveDrag = useCallback(
    (dx: number, dy: number, data: MovePayload, ev: MouseEvent) => {
      setLocalPos({
        x: Math.max(0, data.startX + dx),
        y: Math.max(0, data.startY + dy),
      });
      const over = isOverTrash(ev.clientY);
      setOverTrash(over);
      onOverTrashChange(over);
    },
    [isOverTrash, onOverTrashChange]
  );

  const onMoveEnd = useCallback(
    (dx: number, dy: number, data: MovePayload, ev: MouseEvent) => {
      const newX = Math.max(0, data.startX + dx);
      const newY = Math.max(0, data.startY + dy);
      setLocalPos(null);
      setOverTrash(false);
      onOverTrashChange(false);

      if (isOverTrash(ev.clientY)) {
        dispatch({ type: "DELETE", id: note.id });
        notesApi.remove(note.id);
      } else {
        const updated: StickyNoteData = { ...note, x: newX, y: newY };
        dispatch({ type: "UPDATE", note: updated });
        notesApi.update(updated);
      }
    },
    [dispatch, note, isOverTrash, onOverTrashChange]
  );

  const startMove = useDrag<MovePayload>(onMoveDrag, onMoveEnd);

  // ---- Resize logic ----
  const onResizeDrag = useCallback(
    (dx: number, dy: number, data: ResizePayload) => {
      setLocalSize({
        width: Math.max(MIN_NOTE_WIDTH, data.startW + dx),
        height: Math.max(MIN_NOTE_HEIGHT, data.startH + dy),
      });
    },
    []
  );

  const onResizeEnd = useCallback(
    (dx: number, dy: number, data: ResizePayload) => {
      const newW = Math.max(MIN_NOTE_WIDTH, data.startW + dx);
      const newH = Math.max(MIN_NOTE_HEIGHT, data.startH + dy);
      setLocalSize(null);
      const updated: StickyNoteData = { ...note, width: newW, height: newH };
      dispatch({ type: "UPDATE", note: updated });
      notesApi.update(updated);
    },
    [dispatch, note]
  );

  const startResize = useDrag<ResizePayload>(onResizeDrag, onResizeEnd);

  // ---- Event handlers ----
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isEditing) return;
      bringFront();
      startMove(e, { startX: note.x, startY: note.y });
    },
    [bringFront, startMove, note.x, note.y, isEditing]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent) => {
      bringFront();
      startResize(e, { startW: note.width, startH: note.height });
    },
    [bringFront, startResize, note.width, note.height]
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      bringFront();
      setIsEditing(true);
      requestAnimationFrame(() => textRef.current?.focus());
    },
    [bringFront]
  );

  const handleTextBlur = useCallback(() => {
    setIsEditing(false);
    const text = textRef.current?.innerText ?? "";
    if (text !== note.text) {
      const updated: StickyNoteData = { ...note, text };
      dispatch({ type: "UPDATE", note: updated });
      notesApi.update(updated);
    }
  }, [dispatch, note]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsEditing(false);
      textRef.current?.blur();
    }
  }, []);

  const handleColorChange = useCallback(
    (newColor: NoteColor, e: React.MouseEvent) => {
      e.stopPropagation();
      const updated: StickyNoteData = { ...note, color: newColor };
      dispatch({ type: "UPDATE", note: updated });
      notesApi.update(updated);
    },
    [dispatch, note]
  );

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      dispatch({ type: "DELETE", id: note.id });
      notesApi.remove(note.id);
    },
    [dispatch, note.id]
  );

  // ---- Derived display values ----
  const displayX = localPos?.x ?? note.x;
  const displayY = localPos?.y ?? note.y;
  const displayW = localSize?.width ?? note.width;
  const displayH = localSize?.height ?? note.height;
  const isDragging = localPos !== null;

  const containerStyle: CSSProperties = {
    position: "absolute",
    left: displayX,
    top: displayY,
    width: displayW,
    height: displayH,
    zIndex: note.zIndex,
    background: color.bg,
    borderTop: `4px solid ${color.border}`,
    boxShadow: isDragging
      ? `0 12px 32px ${color.shadow}, 0 4px 12px rgba(0,0,0,0.12)`
      : `0 2px 8px ${color.shadow}, 0 1px 3px rgba(0,0,0,0.08)`,
    borderRadius: 2,
    cursor: isEditing ? "text" : "grab",
    transition: isDragging ? "none" : "box-shadow 0.2s ease, transform 0.15s ease",
    transform: isDragging
      ? "rotate(-1.5deg) scale(1.03)"
      : overTrash
        ? "scale(0.9)"
        : "none",
    opacity: overTrash ? 0.6 : 1,
    display: "flex",
    flexDirection: "column",
    userSelect: isEditing ? "text" : "none",
  };

  return (
    <div
      className="sticky-note"
      style={containerStyle}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
    >
      {/* Header: color dots + close button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 8px 4px",
          flexShrink: 0,
          pointerEvents: isEditing ? "none" : "auto",
        }}
      >
        <div style={{ display: "flex", gap: 4 }}>
          {NOTE_COLORS.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={(e) => handleColorChange(c.name, e)}
              onMouseDown={(e) => e.stopPropagation()}
              style={{
                width: c.name === note.color ? 14 : 10,
                height: c.name === note.color ? 14 : 10,
                borderRadius: "50%",
                background: c.border,
                border:
                  c.name === note.color
                    ? "2px solid rgba(0,0,0,0.3)"
                    : "1px solid rgba(0,0,0,0.15)",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.15s ease",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
        <button
          title="Delete note"
          onClick={handleDelete}
          onMouseDown={(e) => e.stopPropagation()}
          className="note-close-btn"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "rgba(0,0,0,0.3)",
            fontSize: 16,
            lineHeight: 1,
            padding: "0 2px",
            borderRadius: 3,
          }}
        >
          ×
        </button>
      </div>

      {/* Editable text body */}
      <div
        ref={textRef}
        contentEditable={isEditing}
        suppressContentEditableWarning
        onBlur={handleTextBlur}
        onKeyDown={handleKeyDown}
        onMouseDown={isEditing ? (e) => e.stopPropagation() : undefined}
        style={{
          flex: 1,
          padding: "4px 10px 10px",
          fontSize: 14,
          fontFamily: "'Caveat', cursive",
          fontWeight: 500,
          lineHeight: 1.45,
          color: "#3e3e3e",
          outline: "none",
          overflow: "auto",
          wordBreak: "break-word",
          whiteSpace: "pre-wrap",
          letterSpacing: "0.2px",
        }}
      >
        {note.text}
      </div>

      {/* Placeholder when empty */}
      {!note.text && !isEditing && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "rgba(0,0,0,0.2)",
            fontSize: 13,
            fontFamily: "'Caveat', cursive",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          Double-click to edit
        </div>
      )}

      {/* Resize handle */}
      <div
        onMouseDown={handleResizeMouseDown}
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 20,
          height: 20,
          cursor: "nwse-resize",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" style={{ opacity: 0.25 }}>
          <line x1="9" y1="1" x2="1" y2="9" stroke="#333" strokeWidth="1.2" />
          <line x1="9" y1="5" x2="5" y2="9" stroke="#333" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}
