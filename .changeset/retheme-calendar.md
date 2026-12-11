---
'@woldui/react': patch
---

Calendar now matches HeroUI v2.8's: its own raised surface, round 32px days, a solid primary circle for a selected day, the primary tint for a range's middle days, and today in primary text. Also fixes week numbers, which were `<td>` cells with `scope="row"` (invalid HTML) and are now row headers.
