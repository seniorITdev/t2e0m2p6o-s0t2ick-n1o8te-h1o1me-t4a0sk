import type { CSSProperties } from "react";
import { TRASH_ZONE_HEIGHT } from "../utils";

interface Props {
  active: boolean;
  overTrash: boolean;
}

export function TrashZone({ active, overTrash }: Props) {
  let background: string;
  let iconColor: string;
  let labelText: string;
  let scale: string;

  if (overTrash) {
    background = "linear-gradient(to top, rgba(229,57,53,0.35), rgba(229,57,53,0.08) 70%, transparent)";
    iconColor = "#c62828";
    labelText = "Release to delete";
    scale = "scale(1.25)";
  } else if (active) {
    background = "linear-gradient(to top, rgba(239,83,80,0.18), transparent)";
    iconColor = "#ef5350";
    labelText = "Drag here to delete";
    scale = "scale(1.05)";
  } else {
    background = "linear-gradient(to top, rgba(0,0,0,0.04), transparent)";
    iconColor = "#aaa";
    labelText = "Drag here to delete";
    scale = "scale(1)";
  }

  const style: CSSProperties = {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: TRASH_ZONE_HEIGHT,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    background,
    transition: "all 0.25s ease",
    zIndex: 999997,
    pointerEvents: "none",
  };

  return (
    <div style={style}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke={iconColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transition: "all 0.25s ease",
          transform: scale,
          filter: overTrash ? "drop-shadow(0 0 6px rgba(229,57,53,0.4))" : "none",
        }}
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      </svg>
      <span
        style={{
          fontSize: 13,
          fontWeight: overTrash ? 700 : 500,
          color: iconColor,
          letterSpacing: "0.5px",
          transition: "all 0.25s ease",
        }}
      >
        {labelText}
      </span>
    </div>
  );
}