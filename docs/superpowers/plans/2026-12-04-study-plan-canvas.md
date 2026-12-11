# Study Plan Canvas Implementation Plan

**Goal:** Replace the editor with an in-page SVG canvas and Eraser file export.

**Architecture:** Store versioned shapes and connections in the existing whiteboard scene field. Keep parsing/export separate from pointer interactions and from the page's board-specific save queue.

**Tech stack:** React, SVG, TypeScript, Vitest, existing whiteboard API.

- [ ] Replace `src/lib/whiteboard-scene.ts` and its tests: classify blank/native/legacy/unreadable scenes; preserve source on fallback and verify Eraser file structure.
- [ ] Add `src/components/plan/StudyCanvas.tsx` with labeled shapes, drag, connections, deletion and export. Test the editor through user actions.
- [ ] Wire the editor into the study-plan page. Test debounced board-specific saves, retries and switches. Retain fullscreen and board management.
- [ ] Remove the root web package and Vitest exception. Run `npm run typecheck`, `npm run lint`, and `npm test`.
