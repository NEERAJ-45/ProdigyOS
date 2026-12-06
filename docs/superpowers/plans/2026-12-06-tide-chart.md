# Tide Chart Implementation Plan

**Goal:** Show a nautical launch illustration only while the initial session is unresolved.

- [ ] Replace `src/components/shared/BoltLoader.tsx` with a responsive inline SVG plate: three tide contours, a graduated scale, one amber marker, and a static reduced-motion treatment. Expose the loading message as a status.
- [ ] In `src/components/providers/ProfileProvider.tsx`, replace the timed boot sequence with a latch for the first resolved NextAuth status. Keep onboarding gated on authentication and keep children mounted on subsequent refreshes.
- [ ] Exercise initial loading, resolution and refresh with a provider test. Run `npm test`, `npm run typecheck` and `npm run lint`.
