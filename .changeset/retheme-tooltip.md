---
'@woldui/react': patch
---

`Tooltip` is rethemed to the HeroUI v2 tooltip. It takes a `tone` prop (`foreground`, the default and the inverted look it always had; `default`; `primary`; `secondary`; `success`; `warning`; `danger`), a `size` prop (`sm`, `md`, `lg`), a large radius, and an optional `showArrow` prop. The arrow is off by default, as in HeroUI, so the tooltip has no arrow unless you ask for one. The coloured tones are tinted, so their text passes WCAG AA.
