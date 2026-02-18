import { useCallback, useRef } from "react";

/**
 * Payload carried through the drag lifecycle.
 * The consumer passes arbitrary data on mousedown; callbacks receive it
 * alongside accumulated deltas on every move and on release.
 */
type DragCallback<T> = (
  dx: number,
  dy: number,
  payload: T,
  event: MouseEvent
) => void;

/**
 * Reusable drag hook.
 *
 * Returns a `start` function to call from an element's onMouseDown.
 * Internally attaches document-level mousemove/mouseup listeners so the
 * drag continues even when the pointer leaves the originating element.
 */
export function useDrag<T>(
  onMove: DragCallback<T>,
  onEnd?: DragCallback<T>
): (e: React.MouseEvent, data: T) => void {
  const dragging = useRef(false);
  const origin = useRef({ x: 0, y: 0 });
  const payload = useRef<T | null>(null);

  const start = useCallback(
    (e: React.MouseEvent, data: T) => {
      e.preventDefault();
      e.stopPropagation();
      dragging.current = true;
      origin.current = { x: e.clientX, y: e.clientY };
      payload.current = data;

      const handleMove = (ev: MouseEvent) => {
        if (!dragging.current || !payload.current) return;
        onMove(
          ev.clientX - origin.current.x,
          ev.clientY - origin.current.y,
          payload.current,
          ev
        );
      };

      const handleUp = (ev: MouseEvent) => {
        dragging.current = false;
        document.removeEventListener("mousemove", handleMove);
        document.removeEventListener("mouseup", handleUp);
        if (payload.current) {
          onEnd?.(
            ev.clientX - origin.current.x,
            ev.clientY - origin.current.y,
            payload.current,
            ev
          );
        }
      };

      document.addEventListener("mousemove", handleMove);
      document.addEventListener("mouseup", handleUp);
    },
    [onMove, onEnd]
  );

  return start;
}
