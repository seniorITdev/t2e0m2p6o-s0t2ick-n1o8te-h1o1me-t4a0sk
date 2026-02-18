import type { CSSProperties } from "react";
import { TRASH_ZONE_HEIGHT } from "../utils";

interface Props {
  onCancel: () => void;
}

const bannerStyle: CSSProperties = {
  position: "fixed",
  bottom: TRASH_ZONE_HEIGHT + 12,
  left: "50%",
  transform: "translateX(-50%)",
  padding: "8px 20px",
  borderRadius: 8,
  background: "rgba(2,136,209,0.9)",
  color: "white",
  fontSize: 13,
  fontWeight: 600,
  zIndex: 999999,
  display: "flex",
  alignItems: "center",
  gap: 8,
  boxShadow: "0 4px 16px rgba(2,136,209,0.3)",
};

const cancelBtnStyle: CSSProperties = {
  background: "rgba(255,255,255,0.2)",
  border: "none",
  color: "white",
  borderRadius: 4,
  padding: "2px 8px",
  cursor: "pointer",
  fontSize: 12,
  fontWeight: 500,
  marginLeft: 4,
};

export function DrawModeBanner({ onCancel }: Props) {
  return (
    <div style={bannerStyle}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="1.5">
        <rect x="1" y="1" width="12" height="12" rx="1" strokeDasharray="3 2" />
      </svg>
      Click and drag to draw a note
      <button onClick={onCancel} style={cancelBtnStyle}>
        Cancel
      </button>
    </div>
  );
}
