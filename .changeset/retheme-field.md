---
'@woldui/react': patch
---

`Field`'s choice-card layout is rethemed to HeroUI v2. A card gets a 2px border and rounded corners. When its checkbox or radio is checked, it takes the primary border and a primary wash, as HeroUI's cards do. Cards with the old `has-data-checked` selectors never styled their checked state, so they now do.
