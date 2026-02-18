import type { CSSProperties } from "react";
import { TRASH_ZONE_HEIGHT } from "../utils";

interface Props {
  status: string | null;
}

const style: CSSProperties = {
  position: "fixed",
  bottom: TRASH_ZONE_HEIGHT + 12,
  right: 16,
  padding: "5px 12px",
  borderRadius: 6,
  background: "rgba(0,0,0,0.65)",
  color: "white",
  fontSize: 11,
  fontWeight: 500,
  zIndex: 999999,
  animation: "fadeInOut 1.2s ease forwards",
};

export function StatusIndicator({ status }: Props) {
  if (!status) return null;
  return (
    <div style={style}>
      {status === "saved" ? "✓ Saved to API" : "✓ Synced"}
    </div>
  );
}
