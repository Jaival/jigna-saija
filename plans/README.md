# Animation plans

Written by an animation audit at commit 32fcf42, with the uncommitted motion
work (reveals, page cross-fade, title-block contact form) in the working tree.
Each plan is self-contained; give one plan to an agent at a time.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Faster page cross-fade](001-faster-page-cross-fade.md) | MEDIUM | DONE |
| 002 | [Press feedback on buttons](002-press-feedback.md) | MEDIUM | DONE |
| 003 | [Tighter reveal stagger](003-tighter-stagger.md) | LOW | DONE |
| 004 | [Gentle fades under reduced motion](004-gentle-reduced-motion.md) | LOW | DONE |
| 005 | [Lightbox open/close fade](005-lightbox-open-close.md) | LOW | DONE |
| 006 | [Card → cover morph](006-card-to-cover-morph.md) | LOW | DONE |
| 007 | [Filter cross-fade](007-filter-cross-fade.md) | LOW | DONE |

## Order

1. 001 — 004, 006 and 007 build on its opacity-only `vt-in` keyframes.
2. 003, 002 — independent, small.
3. 004 — needs 001.
4. 005 — independent.
5. 007 — needs 001.
6. 006 — needs 001; the riskiest (view-transition names across routes), so last.

## Dependencies

- 004 → 001
- 006 → 001
- 007 → 001

All plans edit `app/globals.css` (Motion section). Run them one after another,
not in parallel.
