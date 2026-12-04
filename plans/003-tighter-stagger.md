# 003 — Tighten the reveal stagger to 60ms

- **Status**: DONE
- **Commit**: 32fcf42 (plus the uncommitted motion work in the working tree)
- **Severity**: LOW
- **Category**: Cohesion & tokens
- **Estimated scope**: 1 file, 1 line

## Problem

Grouped items reveal 90ms apart. A stagger should sit between 30 and 80ms; at
90ms the last of the five process steps (`components/home/Process.tsx`, which
sets `--reveal-i` to 0–4) waits 360ms before it starts.

```css
/* app/globals.css — current */
  .reveal-ready [data-reveal='up'] {
    transition:
      opacity 700ms var(--ease-out),
      translate 700ms var(--ease-out);
    transition-delay: calc(var(--reveal-i, 0) * 90ms);
  }
```

## Target

```css
    transition-delay: calc(var(--reveal-i, 0) * 60ms);
```

## Repo conventions to follow

- `--reveal-i` is set inline per item, e.g. `style={{ '--reveal-i': index } as CSSProperties}` in `components/home/Process.tsx`. Leave those as they are.
- The comment above the rule says "staggers items in a row by 90ms each"; update it to 60ms.

## Steps

1. In `app/globals.css`, change `* 90ms` to `* 60ms` in the `.reveal-ready [data-reveal='up']` rule.
2. In the comment just above it (`/* Scroll reveals. --reveal-i staggers items in a row by 90ms each. */`), change `90ms` to `60ms`.

## Boundaries

- Do NOT change the 700ms durations (long reveals are fine on a marketing page).
- Do NOT touch any component.

## Verification

- **Mechanical**: `bun run lint`, `bun run format:check`, `bun run build` pass.
- **Feel check**: on `/`, scroll to "How a project runs". The five steps arrive as one quick ripple, not one by one. On `/projects`, scroll down: cards in a row land close together.
- **Done when**: no `90ms` remains in the reveal rule or its comment.
