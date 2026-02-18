# Sticky Notes

A single-page web application for creating and managing sticky notes on an interactive board.

## Build & Run

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

**System requirements:** Node.js ≥ 18, npm ≥ 9.  
**Supported browsers:** Latest Chrome (Windows & Mac), Firefox (all platforms), Microsoft Edge.

## Architecture

**State management & data flow.** The application uses React's `useReducer` for centralised, predictable state management. A discriminated-union `NotesAction` type drives a pure `notesReducer` with five actions: `LOAD`, `ADD`, `UPDATE`, `DELETE`, and `BRING_FRONT`. State is lifted into a `NotesContext` provider so any component in the tree can read notes or dispatch actions without prop drilling. Side effects (localStorage persistence, mock API calls) live in the provider's `useEffect` hooks, keeping the reducer pure and testable. localStorage writes are debounced at 300 ms to avoid excessive serialisation on rapid drag operations.

**Interaction layer.** All pointer-based interactions — moving notes, resizing notes, and drawing new notes — are powered by a single generic `useDrag<T>` hook. The hook captures the initial cursor position on `mousedown`, attaches document-level `mousemove` / `mouseup` listeners (ensuring drags continue even when the pointer leaves the target), and delegates accumulated deltas plus a caller-provided payload to `onMove` / `onEnd` callbacks. This eliminates duplicated drag logic across features. Trash-zone detection works by comparing the cursor's `clientY` to the viewport height during drag, providing real-time visual feedback (colour shift, scale, icon animation) before the drop commits the deletion.

**Persistence & API layer.** A dual-persistence strategy ensures resilience and demonstrates API readiness. Every state mutation is immediately persisted to `localStorage` (debounced) so notes survive page reloads. Simultaneously, an async mock REST API (`notesApi`) with simulated 150–350 ms latency mirrors every create / update / delete operation. The mock stores data in a module-scoped array, and every method returns a `Promise`, making it trivial to swap in a real HTTP client (e.g. `fetch` or `axios`) without changing any call sites. A transient status toast confirms each API round-trip to the user.

## Features

| #   | Feature                                       | Status |
| --- | --------------------------------------------- | ------ |
| 1   | Create note at specified size & position       | ✅ Draw mode, double-click, quick add |
| 2   | Resize note by dragging                        | ✅ Bottom-right corner handle |
| 3   | Move note by dragging                          | ✅ Full drag with lift animation |
| 4   | Delete note via trash zone                     | ✅ Drag to bottom trash area |
| I   | Enter/edit note text                           | ✅ Double-click to enter edit mode |
| II  | Move notes to front (z-order)                  | ✅ Click or interact brings to front |
| III | Save/restore via localStorage                  | ✅ Debounced auto-save |
| IV  | Different note colours                         | ✅ 6 colours; per-note + toolbar picker |
| V   | Save to REST API (async mocks)                 | ✅ Full CRUD with latency simulation |

## Project Structure

```
src/
├── api/
│   └── notesApi.ts          # Async mock REST API
├── components/
│   ├── Board.tsx             # Main canvas holding notes
│   ├── CreationOverlay.tsx   # Draw-to-create overlay
│   ├── DrawModeBanner.tsx    # Floating instruction banner
│   ├── StatusIndicator.tsx   # API sync toast
│   ├── StickyNote.tsx        # Individual note (move, resize, edit, colour)
│   ├── Toolbar.tsx           # Top action bar
│   ├── TrashZone.tsx         # Bottom delete zone
│   └── index.ts
├── hooks/
│   ├── useDrag.ts            # Generic drag interaction hook
│   └── index.ts
├── store/
│   ├── notesReducer.ts       # Pure reducer for notes state
│   ├── NotesContext.tsx       # Context provider with persistence logic
│   └── index.ts
├── styles/
│   └── global.css            # Global resets & animations
├── types/
│   └── index.ts              # Shared TypeScript interfaces & types
├── utils/
│   ├── constants.ts          # Colour palette, dimensions, keys
│   ├── helpers.ts            # ID generation, localStorage I/O
│   └── index.ts
├── App.tsx                   # Root component (mode, layout)
└── main.tsx                  # Entry point (ReactDOM, providers)
```
