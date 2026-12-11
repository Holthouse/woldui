---
'@woldui/react': patch
---

`Command` matches HeroUI v2.8's listbox: group titles are `text-xs` at normal weight in the muted foreground, indented `pl-1` rather than `font-medium` and `px-2`; rows sit in a `gap-0.5` stack; the empty state is a 40px top-aligned row like the listbox's empty content, not a centred block; and the selected check is primary. Adds an `Empty` story.
