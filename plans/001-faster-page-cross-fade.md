# 001 — Make the page cross-fade fast and still

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted motion work in the working tree: `app/globals.css` motion section, `components/RevealOnScroll.tsx`, `<ViewTransition>` in `app/layout.tsx`)
- **Severity**: MEDIUM
- **Category**: Purpose & frequency / Easing & duration
- **Estimated scope**: 1 file, ~10 lines

## Problem

Every client-side navigation runs a view transition on the page content. It is
the most frequent animation on the site, and it takes 440ms end to end
(160ms out, then an 80ms delay, then 360ms in) and moves the whole page 8px.
Frequent UI motion should stay under 300ms and should not move the page.

```tsx
/* app/layout.tsx — current, keep as is */
<main id="main-content" className="flex-1">
  {/* Cross-fades the page content on navigation. */}
  <ViewTransition default="page">{children}</ViewTransition>
</main>
```

```css
/* app/globals.css — current (motion section) */
@keyframes vt-out {
  to {
    opacity: 0;
  }
}
@keyframes vt-in {
  from {
    opacity: 0;
    translate: 0 8px;
  }
}
...
@media (prefers-reduced-motion: no-preference) {
  ...
  /* Page cross-fade (the <ViewTransition default="page"> in the layout). */
  ::view-transition-old(.page) {
    animation: vt-out 160ms ease-out both;
  }
  ::view-transition-new(.page) {
    animation: vt-in 360ms var(--ease-out) 80ms both;
  }
}
```

## Target

Opacity only. Old page out in 120ms, new page in over 200ms, both starting at
once, both on the repo's `--ease-out` token.

```css
/* target */
@keyframes vt-out {
  to {
    opacity: 0;
  }
}
@keyframes vt-in {
  from {
    opacity: 0;
  }
}
...
  ::view-transition-old(.page) {
    animation: vt-out 120ms var(--ease-out) both;
  }
  ::view-transition-new(.page) {
    animation: vt-in 200ms var(--ease-out) both;
  }
```

## Repo conventions to follow

- The easing token is `--ease-out: cubic-bezier(0.22, 1, 0.36, 1);` on `:root` in `app/globals.css`. Use `var(--ease-out)`; do not add a new curve.
- All motion that moves content lives inside `@media (prefers-reduced-motion: no-preference)` in `app/globals.css`. Keep the two `::view-transition-*` rules there.

## Steps

1. In `app/globals.css`, in `@keyframes vt-in`, delete the line `translate: 0 8px;`. The `from` block keeps only `opacity: 0;`.
2. In `app/globals.css`, change `::view-transition-old(.page)` to `animation: vt-out 120ms var(--ease-out) both;`.
3. In `app/globals.css`, change `::view-transition-new(.page)` to `animation: vt-in 200ms var(--ease-out) both;` (no delay).

## Boundaries

- Do NOT touch `app/layout.tsx` or any component.
- Do NOT change the `@media (prefers-reduced-motion: reduce)` block (plan 004 owns it).
- Do NOT add dependencies.
- If the CSS above does not match what you find, STOP and report.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` all pass.
- **Feel check** (`bun run dev`, Chrome):
  - Click Projects → a project → "← All projects" → Contact. The new page is readable almost at once; nothing slides.
  - DevTools → Animations panel → 10% speed. Confirm the old and new page fade at the same time (no gap where the page is blank), and the new page does not move vertically.
  - Navigate quickly between two pages several times. It never feels like it waits.
- **Done when**: the two rules read exactly as in Target and the page does not move during navigation.
