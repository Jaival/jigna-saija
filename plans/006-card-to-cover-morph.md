# 006 — Morph the card photo into the project page cover

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted motion work: `<ViewTransition default="page">` in `app/layout.tsx`, `components/ProjectCard.tsx` with `data-reveal="up"`)
- **Severity**: LOW (missed opportunity)
- **Category**: Missed opportunities
- **Depends on**: 001 (page cross-fade timing)
- **Estimated scope**: 3 files, ~30 lines

## Problem

Clicking a project card opens `/projects/[id]`, whose first gallery photo is
the same image as the card cover (`project.images[0]`). Today the card fades
out with the page and the photo fades in elsewhere; nothing tells the user it
is the same photo. React 19.3's `<ViewTransition name>` can morph one into the
other. Next.js 16 documents this exact pattern in
`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md` (Step 1,
"Morph a thumbnail into a hero image"). Read that section first.

Current code:

```tsx
// components/ProjectCard.tsx — current
<Link
  href={`/projects/${project.id}`}
  data-reveal="up"
  className="group block"
>
  <div className="relative aspect-[4/3] overflow-hidden bg-ph">
    <Image
      src={project.images[0]!}
      alt={project.title}
      fill
      sizes={sizes}
      className="card-zoom object-cover"
    />
  </div>
```

```tsx
// components/gallery/ImageGallery.tsx — current (first tile is the cover)
{imageUrls.map((src, i) => (
  <button
    key={src}
    type="button"
    aria-label={`Open photo ${i + 1} of ${total}`}
    onClick={() => setIndex(i)}
    className={`bg-ph relative block w-full cursor-zoom-in overflow-hidden ${
      i === 0 ? 'aspect-[3/2] md:col-span-2' : 'aspect-[4/3]'
    }`}
  >
    <Image ... />
  </button>
))}
```

`ImageGallery` receives `title` and `imageUrls` only; it is rendered from
`app/projects/[id]/page.tsx` as `<ImageGallery title={project.title} imageUrls={project.images} />`.

## Target

- A shared name `cover-${project.id}` on the card's photo frame and on the first gallery tile.
- `share="morph"` and `default="none"` on both, so the pair only morphs with each other and does not run its own fade on unrelated transitions. (Per the docs: with `default="none"` you must keep `share`, or the morph silently stops.)
- Morph: 400ms, `cubic-bezier(0.77, 0, 0.175, 1)` (strong ease-in-out for on-screen movement).

```css
/* app/globals.css — add a token to :root next to --ease-out */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);

/* app/globals.css — inside the Motion section's
   @media (prefers-reduced-motion: no-preference) block */
::view-transition-group(.morph) {
  animation-duration: 400ms;
  animation-timing-function: var(--ease-in-out);
}
```

```tsx
// components/ProjectCard.tsx — target
import { ViewTransition } from 'react';
...
<ViewTransition name={`cover-${project.id}`} share="morph" default="none">
  <div className="relative aspect-[4/3] overflow-hidden bg-ph">
    <Image ... unchanged ... />
  </div>
</ViewTransition>
```

```tsx
// components/gallery/ImageGallery.tsx — target: new prop, wrap tile 0 only
type ImageGalleryProps = {
  title: string;
  imageUrls: string[];
  /** Names the cover tile so it morphs from the project card. */
  coverName: string;
};
...
{imageUrls.map((src, i) => {
  const tile = ( <button ...unchanged...>...</button> );
  return i === 0 ? (
    <ViewTransition key={src} name={coverName} share="morph" default="none">
      {tile}
    </ViewTransition>
  ) : (
    <Fragment key={src}>{tile}</Fragment>
  );
})}
```

(When wrapping, move `key={src}` from the `<button>` to the outer element.)

```tsx
// app/projects/[id]/page.tsx — target
<ImageGallery
  title={project.title}
  imageUrls={project.images}
  coverName={`cover-${project.id}`}
/>
```

## Repo conventions to follow

- `ViewTransition` is imported from `'react'` (see `app/layout.tsx`: `import React, { ViewTransition } from 'react';`).
- Easing tokens live on `:root` in `app/globals.css` (`--ease-out` exists; add `--ease-in-out` beside it).

## Steps

1. Read the "Step 1: Morph a thumbnail into a hero image" section of `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`.
2. Add `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);` to `:root` in `app/globals.css`, below `--ease-out`.
3. Add the `::view-transition-group(.morph)` rule inside the Motion section's `@media (prefers-reduced-motion: no-preference)` block.
4. In `components/ProjectCard.tsx`, import `ViewTransition` from `'react'` and wrap the photo frame `<div>` as in Target.
5. In `components/gallery/ImageGallery.tsx`, add the `coverName` prop, import `ViewTransition` and `Fragment` from `'react'`, and wrap only tile 0 as in Target.
6. In `app/projects/[id]/page.tsx`, pass `coverName={`cover-${project.id}`}`.

## Boundaries

- Names must be unique on a page. `cover-${id}` appears once on `/projects`, once on `/` (in Selected work), and once on the detail page. Do NOT add the name to the home Hero image (`components/home/Hero.tsx`).
- Do NOT change the card or gallery layout.
- If the browser has no View Transitions support, nothing should break; do not add a fallback.
- If the morph does not play because the detail page suspends first (the docs explain this), report it; do not add Suspense or loading changes.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check** (`bun run dev`, Chrome):
  - On `/projects`, click a card. Its photo grows and moves into the wide first photo of the project page while the rest of the page fades.
  - Press browser Back: the photo returns to its card.
  - DevTools → Animations → 10%: the photo is one object moving; there is no double image or flash of the grey placeholder.
  - Hover zoom on cards still works.
  - Emulate `prefers-reduced-motion: reduce`: the morph group gets no custom duration; confirm it is acceptable or report.
- **Done when**: card → detail and Back both morph the cover.
