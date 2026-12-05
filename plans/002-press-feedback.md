# 002 — Add press feedback to buttons

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted work in the working tree, including the new title-block form in `components/contactMe.tsx`)
- **Severity**: MEDIUM
- **Category**: Physicality & origin
- **Estimated scope**: 1 CSS utility + 6 class strings in 6 files

## Problem

No button reacts when pressed. A small scale-down on `:active` confirms the
press and makes the UI feel physical. Current class strings (verbatim):

```tsx
// components/contactMe.tsx — submit button
className="min-h-12 bg-ink px-8 text-bg transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"

// components/contactMe.tsx — const chipClass (the radio "chips" for project type and stage)
'inline-flex min-h-10 cursor-pointer items-center border border-line px-3 text-[0.9375rem] transition-colors duration-150 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink'

// components/projects.tsx — filter buttons (template literal)
`min-h-11 rounded-full border px-5 text-[0.9375rem] transition-colors duration-150 ${...}`

// components/gallery/ImageGallery.tsx:14 — const circleButton (prev/next in the lightbox)
'inline-flex size-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-ink'

// components/ThemeToggle.tsx — inside cn(...)
'inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors duration-150 hover:border-ink [&_svg]:size-[18px]'

// components/ui/dialog.tsx:66 — the lightbox close button
className="border-line bg-bg text-ink hover:border-ink absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full border transition-colors"
```

## Target

One shared utility, `press`, that owns the transition for these elements and
scales them to 0.97 while pressed. It uses the CSS `scale` property (not
`transform`) so it never conflicts with Tailwind translate utilities.

```css
/* app/globals.css — add next to the other @utility blocks, after `link-quiet` */

/* Press feedback for buttons: a 3% scale-down while held. Owns the element's
   transition, so do not combine it with transition-* or duration-* classes. */
@utility press {
  transition-property: color, background-color, border-color, opacity, scale;
  transition-duration: 160ms;
  transition-timing-function: var(--ease-out);
  @media (prefers-reduced-motion: no-preference) {
    &:active:not(:disabled) {
      scale: 0.97;
    }
  }
}
```

In each class string above: remove `transition-colors` or `transition-opacity`
and any `duration-150`, and add `press`.

## Repo conventions to follow

- Custom utilities are declared with `@utility name { ... }` in `app/globals.css`; exemplar: `@utility link-quiet` (has its own `transition` and `&:hover`).
- Easing token: `var(--ease-out)` (`cubic-bezier(0.22, 1, 0.36, 1)`), defined on `:root` in `app/globals.css`.

## Steps

1. Add the `@utility press` block above to `app/globals.css`, directly after the `@utility link-quiet { ... }` block.
2. `components/contactMe.tsx`, submit button: replace `transition-opacity duration-150` with `press`.
3. `components/contactMe.tsx`, `chipClass`: replace `transition-colors duration-150` with `press`.
4. `components/projects.tsx`, filter button: replace `transition-colors duration-150` with `press`.
5. `components/gallery/ImageGallery.tsx`, `circleButton`: replace `transition-colors` with `press`.
6. `components/ThemeToggle.tsx`: replace `transition-colors duration-150` with `press`.
7. `components/ui/dialog.tsx`, the `DialogPrimitive.Close` button: replace `transition-colors` with `press`.
8. Run `bun run format:write`, then `bun run format:check`.

## Boundaries

- Do NOT add `press` to links, project cards or the gallery thumbnails (cards already zoom on hover; a scale on a large card looks wrong).
- Do NOT use `transform` or `scale-*` Tailwind classes for this; use the utility.
- Do NOT change colours, sizes or layout.
- If a class string differs from the excerpt, STOP and report.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check** (`bun run dev`):
  - Press and hold each button: filter chip on /projects, a project-type chip and the submit button on /contact-me, the theme toggle, the lightbox prev/next/close. Each shrinks slightly and springs back on release.
  - Hover colour changes still fade (about 160ms), not snap.
  - A disabled submit button (while "Sending…") does not shrink.
  - DevTools → Rendering → emulate `prefers-reduced-motion: reduce`: no shrink; colour changes still fade.
- **Done when**: all six elements use `press` and no `transition-colors` / `transition-opacity` / `duration-150` remains on them.
