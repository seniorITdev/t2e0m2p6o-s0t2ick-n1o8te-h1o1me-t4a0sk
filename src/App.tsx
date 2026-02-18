import { useState, useEffect, useCallback } from "react";
import type { AppMode, NoteColor } from "./types";
import { useNotes } from "./store";
import { Toolbar, Board, TrashZone, StatusIndicator, DrawModeBanner } from "./components";

export function App() {
  const { apiStatus, quickAdd } = useNotes();
  const [mode, setMode] = useState<AppMode>("normal");
  const [selectedColor, setSelectedColor] = useState<NoteColor>("Yellow");
  const [anyDragging, setAnyDragging] = useState(false);
  const [overTrash, setOverTrash] = useState(false);

  // Detect when any sticky note is being dragged to activate the trash zone
  useEffect(() => {
    let mouseIsDown = false;

    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".sticky-note")) {
        mouseIsDown = true;
      }
    };
    const onMove = () => {
      if (mouseIsDown) setAnyDragging(true);
    };
    const onUp = () => {
      mouseIsDown = false;
      setAnyDragging(false);
      setOverTrash(false);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
  }, []);

  const handleOverTrashChange = useCallback((isOver: boolean) => {
    setOverTrash(isOver);
  }, []);

  const handleQuickAdd = useCallback(() => {
    quickAdd(selectedColor);
  }, [quickAdd, selectedColor]);

  const exitDrawMode = useCallback(() => setMode("normal"), []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      <Toolbar
        mode={mode}
        setMode={setMode}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        onQuickAdd={handleQuickAdd}
      />

      <Board
        mode={mode}
        selectedColor={selectedColor}
        onNoteCreated={exitDrawMode}
        onOverTrashChange={handleOverTrashChange}
      />

      <TrashZone active={anyDragging} overTrash={overTrash} />
      <StatusIndicator status={apiStatus} />
      {mode === "draw" && <DrawModeBanner onCancel={exitDrawMode} />}
    </div>
  );
}
