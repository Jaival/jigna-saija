# 007 — Cross-fade the project grid when the filter changes

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted motion work, including `RevealOnScroll` and the `--reveal-i` stagger in `components/projects.tsx`)
- **Severity**: LOW (missed opportunity)
- **Category**: Missed opportunities
- **Estimated scope**: 2 files, ~20 lines

## Problem

On `/projects`, choosing All / Architecture / Interior swaps the cards on
screen in one frame. A short cross-fade tells the user the list changed.

```tsx
// components/projects.tsx — current
import { useState, type CSSProperties } from 'react';
...
const [filter, setFilter] = useState<Filter>('all');
...
onClick={() => setFilter(value)}
...
<ul className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-8 gap-y-14">
  {visible.map((project, index) => ( ... ))}
</ul>
```

A plain `setState` does not trigger `<ViewTransition>`; it must run inside
`startTransition` (see `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`, "same-route transitions").

## Target

- Wrap the filter update in `startTransition`.
- Wrap the `<ul>` in `<ViewTransition update="grid-fade" default="none">`.
- Old grid out in 120ms, new grid in over 200ms, opacity only, `var(--ease-out)`.

```tsx
// components/projects.tsx — target
import { startTransition, useState, ViewTransition, type CSSProperties } from 'react';
...
onClick={() => startTransition(() => setFilter(value))}
...
<ViewTransition update="grid-fade" default="none">
  <ul className="...unchanged...">...</ul>
</ViewTransition>
```

```css
/* app/globals.css — Motion section, OUTSIDE the media queries (opacity only,
   so it is fine under reduced motion too). Reuses the existing vt-out / vt-in
   keyframes; after plan 001 both are opacity-only. */
::view-transition-old(.grid-fade) {
  animation: vt-out 120ms var(--ease-out) both;
}
::view-transition-new(.grid-fade) {
  animation: vt-in 200ms var(--ease-out) both;
}
```

## Repo conventions to follow

- `ViewTransition` is imported from `'react'` (exemplar: `app/layout.tsx`).
- Keyframes `vt-out` and `vt-in` already exist in `app/globals.css`; reuse them.

## Steps

1. Confirm plan 001 is done (`@keyframes vt-in` has no `translate`). If not, STOP.
2. In `components/projects.tsx`, update the React import and the `onClick` as in Target.
3. Wrap the `<ul>` in `<ViewTransition update="grid-fade" default="none">`.
4. Add the two CSS rules to the Motion section of `app/globals.css`, outside any `@media` block.

## Boundaries

- Do NOT change the filter buttons' look (plan 002 may add `press` to them; that is fine).
- Do NOT change `components/RevealOnScroll.tsx`. Cards inserted below the fold still reveal on scroll; cards on screen show at once and are covered by this fade.
- Do NOT animate card positions individually.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check** (`bun run dev`, `/projects`):
  - Click Architecture, Interior, All. The grid fades quickly between sets; the buttons update at once.
  - Click filters fast several times: it never queues up or feels slow.
  - DevTools → Animations → 10%: no moment where the grid is blank for long; no double-exposed cards that look broken.
  - Scroll down after a filter change: lower cards still reveal on scroll.
- **Done when**: filter changes fade, page navigation fade still works.
