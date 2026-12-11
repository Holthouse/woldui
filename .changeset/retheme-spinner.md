---
'@woldui/react': patch
---

Spinner now looks like HeroUI v2.8's: two quarter-rings turning on different curves, with `variant` (`default`, `simple`, `dots`), `size` (`sm`, `md`, `lg`) and `tone` props. Without them it is still a 16px spinner in the current text colour, so existing call sites are unchanged.
