---
'@woldui/react': patch
---

Solid danger surfaces with white text now pass WCAG AA. Danger buttons (`solid`, `shadow`, `destructive`), danger alerts, the active danger page in Pagination, pressed danger toggles and solid danger bubbles now use the new `bg-danger-solid` (6.06:1, previously 4.14:1). Dark-mode `danger-text` moves to the 500 step, so danger text passes on dark surfaces and tints. The theme also adds the `--motion-shimmer` token that Skeleton reads.
