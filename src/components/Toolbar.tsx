import type { CSSProperties } from "react";
import type { AppMode, NoteColor } from "../types";
import { NOTE_COLORS } from "../utils";

interface Props {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  selectedColor: NoteColor;
  setSelectedColor: (color: NoteColor) => void;
  onQuickAdd: () => void;
}

const barStyle: CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: 52,
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(0,0,0,0.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  zIndex: 999999,
  fontFamily: "'DM Sans', system-ui, sans-serif",
};

export function Toolbar({
  mode,
  setMode,
  selectedColor,
  setSelectedColor,
  onQuickAdd,
}: Props) {
  return (
    <div style={barStyle}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <rect x="2" y="2" width="22" height="22" rx="2" fill="#fff9c4" stroke="#f9e547" strokeWidth="1.5" />
          <rect x="5" y="5" width="16" height="16" rx="1.5" fill="#fce4ec" stroke="#f48fb1" strokeWidth="1" />
          <rect x="8" y="8" width="10" height="10" rx="1" fill="#e1f5fe" stroke="#4fc3f7" strokeWidth="0.8" />
        </svg>
        <span style={{ fontSize: 16, fontWeight: 700, color: "#333", letterSpacing: "-0.3px" }}>
          Sticky Notes
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Color picker */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginRight: 8,
            padding: "4px 8px",
            borderRadius: 6,
            background: "rgba(0,0,0,0.03)",
          }}
        >
          <span style={{ fontSize: 12, color: "#888", marginRight: 4 }}>Color:</span>
          {NOTE_COLORS.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => setSelectedColor(c.name)}
              style={{
                width: selectedColor === c.name ? 20 : 16,
                height: selectedColor === c.name ? 20 : 16,
                borderRadius: "50%",
                background: c.border,
                border:
                  selectedColor === c.name
                    ? "2px solid #555"
                    : "1.5px solid rgba(0,0,0,0.12)",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.15s ease",
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        {/* Quick add */}
        <button
          title="Quick add note at random position"
          onClick={onQuickAdd}
          className="toolbar-btn"
          style={{
            padding: "7px 14px",
            borderRadius: 7,
            border: "1px solid rgba(0,0,0,0.1)",
            background: "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
            color: "#555",
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "inherit",
          }}
        >
          <span style={{ fontSize: 17, lineHeight: 1 }}>+</span> Quick Add
        </button>

        {/* Draw mode toggle */}
        <button
          title={mode === "draw" ? "Exit draw mode" : "Draw a note on the board"}
          onClick={() => setMode(mode === "draw" ? "normal" : "draw")}
          className="toolbar-btn"
          style={{
            padding: "7px 14px",
            borderRadius: 7,
            border: mode === "draw" ? "1.5px solid #4fc3f7" : "1px solid rgba(0,0,0,0.1)",
            background: mode === "draw" ? "#e1f5fe" : "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
            color: mode === "draw" ? "#0288d1" : "#555",
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontFamily: "inherit",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="1" width="12" height="12" rx="1" strokeDasharray="3 2" />
          </svg>
          {mode === "draw" ? "Drawing…" : "Draw Note"}
        </button>
      </div>
    </div>
  );
}
