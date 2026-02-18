import { useState, useCallback, useRef, type CSSProperties } from "react";
import { MIN_NOTE_WIDTH, MIN_NOTE_HEIGHT } from "../utils";

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Props {
  onCreated: (x: number, y: number, width: number, height: number) => void;
}

export function CreationOverlay({ onCreated }: Props) {
  const [rect, setRect] = useState<Rect | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;

      const boardRect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - boardRect.left;
      const y = e.clientY - boardRect.top;
      startRef.current = { x, y };
      setRect({ x, y, width: 0, height: 0 });

      const onMove = (ev: MouseEvent) => {
        if (!startRef.current) return;
        const cx = ev.clientX - boardRect.left;
        const cy = ev.clientY - boardRect.top;
        setRect({
          x: Math.min(startRef.current.x, cx),
          y: Math.min(startRef.current.y, cy),
          width: Math.abs(cx - startRef.current.x),
          height: Math.abs(cy - startRef.current.y),
        });
      };

      const onUp = (ev: MouseEvent) => {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);

        if (!startRef.current) return;
        const cx = ev.clientX - boardRect.left;
        const cy = ev.clientY - boardRect.top;
        const rx = Math.min(startRef.current.x, cx);
        const ry = Math.min(startRef.current.y, cy);
        const rw = Math.abs(cx - startRef.current.x);
        const rh = Math.abs(cy - startRef.current.y);

        // Only create note if the drawn area exceeds a minimum threshold
        if (rw > 30 && rh > 30) {
          onCreated(
            rx,
            ry,
            Math.max(MIN_NOTE_WIDTH, rw),
            Math.max(MIN_NOTE_HEIGHT, rh)
          );
        }

        setRect(null);
        startRef.current = null;
      };

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [onCreated]
  );

  const overlayStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    cursor: "crosshair",
    zIndex: 999998,
  };

  return (
    <div onMouseDown={handleMouseDown} style={overlayStyle}>
      {rect && rect.width > 2 && rect.height > 2 && (
        <div
          style={{
            position: "absolute",
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
            border: "2px dashed rgba(100,100,100,0.5)",
            borderRadius: 3,
            background: "rgba(255,255,255,0.15)",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              position: "absolute",
              bottom: -22,
              right: 0,
              fontSize: 11,
              color: "#888",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {Math.round(rect.width)} × {Math.round(rect.height)}
          </span>
        </div>
      )}
    </div>
  );
}
