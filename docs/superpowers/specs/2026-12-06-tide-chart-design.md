# Tide Chart — Samundar startup

Replace the gold lightning bolt with an ink-blue launch screen. Center the Samundar wordmark above a responsive SVG of three tidal contours. An amber marker follows the crest while the session is loading. A single visible status reads “Opening your workspace…”. Keep the illustration decorative and static when reduced motion is requested.

## Implementation scope

- `src/components/shared/BoltLoader.tsx`: replace the bolt, shimmer and percentage with the chart and a single accessible status. Use inline vectors and existing styling facilities; the loader must not depend on a network asset.
- `src/components/providers/ProfileProvider.tsx`: replace the timed boot stages with the initial session loading state. Show the appropriate content once the session resolves, including for signed-out users. Do not hold a ready session open to finish an animation or replay the startup screen during background session refreshes. Preserve first-time onboarding.

## Verification

Check slow and already-resolved sessions, signed-out and first-time users, and a refresh after initial resolution. Confirm the status is readable on narrow screens and motion stops with reduced motion enabled. Run the project typecheck, lint and available tests.
