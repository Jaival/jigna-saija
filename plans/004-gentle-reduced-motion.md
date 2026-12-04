# 004 — Keep gentle fades under reduced motion

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted motion work in the working tree)
- **Severity**: LOW
- **Category**: Accessibility
- **Depends on**: 001 (same `::view-transition-*` rules; do 001 first)
- **Estimated scope**: 1 file, ~30 lines

## Problem

With `prefers-reduced-motion: reduce`, every animation is removed, including
plain opacity fades. Reduced motion means no movement, not no feedback:
fades help users see that content changed (page navigation) or arrived.

Current state in `app/globals.css`:

- All reveal and hero rules sit inside `@media (prefers-reduced-motion: no-preference)`, so reduced-motion users get nothing.
- The view-transition rules are inside the same block, and a separate block forces them off:

```css
/* app/globals.css — current */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

## Target

Under reduced motion: page cross-fade and scroll reveals fade (opacity only,
200ms, `var(--ease-out)`); no translate, no scale, no drafting-line draw, no
hero rise. Replace the `reduce` block above with:

```css
/* target — replaces the current `reduce` block */
@media (prefers-reduced-motion: reduce) {
  /* No movement, but keep short fades so changes are still visible. */
  .reveal-ready [data-reveal='up'] {
    transition: opacity 200ms var(--ease-out);
  }
  .reveal-ready [data-reveal='up']:not([data-revealed]) {
    opacity: 0;
  }
  ::view-transition-group(*) {
    animation: none;
  }
  ::view-transition-old(.page) {
    animation: vt-out 120ms var(--ease-out) both;
  }
  ::view-transition-new(.page) {
    animation: vt-in 200ms var(--ease-out) both;
  }
}
```

This relies on plan 001 having made `vt-in` opacity-only (no `translate`).
Check that `@keyframes vt-in` contains only `from { opacity: 0; }` before you
start.

## Repo conventions to follow

- Motion lives in the "Motion" section at the end of `app/globals.css`, and the header comment of that section says: "Every rule that hides or moves content sits inside prefers-reduced-motion: no-preference". Update that sentence to: "Movement sits inside prefers-reduced-motion: no-preference; under reduce, reveals and the page change only fade."
- `.reveal-ready` is added to `<html>` by `components/RevealOnScroll.tsx`; do not change that file.

## Steps

1. Confirm plan 001 is done (`@keyframes vt-in` has no `translate`). If not, STOP.
2. In `app/globals.css`, replace the whole `@media (prefers-reduced-motion: reduce) { ... }` block at the end with the Target block.
3. Update the motion section's header comment as described above.

## Boundaries

- Do NOT add reduced-motion versions of the hero animations, the drafting line, or the card hover zoom. They stay off.
- Do NOT touch any component.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check**: DevTools → Rendering → emulate `prefers-reduced-motion: reduce`, then reload `/`.
  - The hero shows at rest (no rise, no photo fade).
  - Scrolling down, sections fade in without moving up. The drafting lines are already drawn.
  - Navigating between pages fades; nothing slides.
  - Hovering a project card does not zoom the photo.
- **Done when**: under reduced motion only opacity changes; with no preference, everything behaves as before.
