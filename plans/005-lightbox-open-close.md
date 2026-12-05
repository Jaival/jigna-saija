# 005 — Fade the lightbox in and out

- **Status**: DONE
- **Commit**: 32fcf42 (plus uncommitted fixes in `components/gallery/ImageGallery.tsx`: `sm:max-w-none` and the new `sizes`)
- **Severity**: LOW (missed opportunity)
- **Category**: Missed opportunities
- **Estimated scope**: 2 files, ~30 lines

## Problem

The project photo lightbox (a Radix Dialog) appears and disappears in one
frame. The overlay and the full-screen content have no enter or exit motion:

```tsx
// components/ui/dialog.tsx — current
<DialogPrimitive.Overlay
  data-slot="dialog-overlay"
  className={cn('bg-ink/95 fixed inset-0 z-50', className)}
  {...props}
/>
...
<DialogPrimitive.Content
  data-slot="dialog-content"
  aria-describedby={undefined}
  className={cn(
    'bg-bg border-line fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 border p-6 sm:max-w-lg',
    className,
  )}
  {...props}
>
```

The only user of this dialog is `components/gallery/ImageGallery.tsx`, which
passes `className="bg-bg fixed inset-0 h-dvh w-screen max-w-none sm:max-w-none translate-x-0 translate-y-0 border-0 p-0"`.

## Target

- Open: overlay and content fade in over 200ms `var(--ease-out)`; the photo area also settles from `scale: 0.98` to 1.
- Close: both fade out over 150ms `var(--ease-out)` (exits are faster than entrances).
- Use **keyframes** keyed on Radix's `data-state` attribute. Radix keeps the element mounted until its exit `animationend`, so a keyframe exit is required here (a transition would be cut off).
- Reduced motion: keep the fades, drop the scale.

```css
/* app/globals.css — add to the Motion section, outside any media query */
@keyframes dialog-in {
  from {
    opacity: 0;
  }
}
@keyframes dialog-out {
  to {
    opacity: 0;
  }
}
@keyframes dialog-photo-in {
  from {
    scale: 0.98;
  }
}

[data-slot='dialog-overlay'][data-state='open'],
[data-slot='dialog-content'][data-state='open'] {
  animation: dialog-in 200ms var(--ease-out);
}
[data-slot='dialog-overlay'][data-state='closed'],
[data-slot='dialog-content'][data-state='closed'] {
  animation: dialog-out 150ms var(--ease-out) forwards;
}

@media (prefers-reduced-motion: no-preference) {
  [data-slot='dialog-content'][data-state='open'] [data-slot='lightbox-photo'] {
    animation: dialog-photo-in 200ms var(--ease-out);
  }
}
```

```tsx
// components/gallery/ImageGallery.tsx — add the data-slot to the photo wrapper
<div
  data-slot="lightbox-photo"
  className="absolute inset-x-0 top-0 bottom-20 md:inset-x-24"
>
```

## Repo conventions to follow

- Easing token `var(--ease-out)` = `cubic-bezier(0.22, 1, 0.36, 1)` in `app/globals.css`.
- shadcn-style components already expose `data-slot` attributes (`dialog-overlay`, `dialog-content`); target those in CSS instead of adding classes.

## Steps

1. Add the CSS block above to the Motion section at the end of `app/globals.css`.
2. In `components/gallery/ImageGallery.tsx`, add `data-slot="lightbox-photo"` to the `<div className="absolute inset-x-0 top-0 bottom-20 md:inset-x-24">` that wraps the large `<Image>`.

## Boundaries

- Do NOT animate the photo when the user steps with prev/next or arrow keys. That is a keyboard action, repeated quickly; it must stay instant. (The `dialog-photo-in` rule only runs when the dialog opens, because the wrapper div is not re-mounted on step; if you find it re-mounting, STOP and report.)
- Do NOT add `tw-animate-css` or any dependency.
- Do NOT change the dialog's layout classes.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check** (`bun run dev`, open any project, click a photo):
  - Opening fades the dark overlay and the photo in; the photo settles very slightly. Closing (X, Escape, or overlay) fades out quickly, and the page underneath is never left half-covered.
  - Press → several times fast: photos change instantly, no fade per step.
  - DevTools → Animations → 10%: open and close; the exit actually plays (not cut off).
  - Emulate `prefers-reduced-motion: reduce`: fades remain, no scale.
- **Done when**: open and close both animate, stepping does not.
