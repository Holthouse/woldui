# @woldui/react

## 0.2.0

### Minor Changes

- 0313dda: Accordion is rethemed to HeroUI v2.8, with `light`, `shadow`, `bordered` and `splitted` variants and a rotating chevron indicator.
- ab6be05: `AlertDialog` is rethemed to the HeroUI v2 modal. It shares `Dialog`'s surface, radius, shadow and padding, adds a `backdrop` prop (`opaque`, `blur` or `transparent`), and gives `AlertDialogMedia` a round, tinted icon well. Its `size` names (`default` and `sm`) are unchanged; `default` is now 28rem wide on larger screens, up from 24rem.
- 0f715f2: Avatar is rethemed to HeroUI v2.8: sizes match HeroUI's sm, md (the new default) and lg, `radius` takes none, sm, md, lg or full, `tone` tints the fallback and `isBordered` draws a ring in the tone. Avatars in a group now overlap and lift on hover. Passing `size="sm"` or `size="lg"` renders larger or smaller than before.
- 77a912e: Badge is rethemed to HeroUI v2.8, with `solid`, `bordered`, `light`, `flat`, `faded`, `shadow` and `dot` variants, six `tone`s, `sm`, `md` and `lg` sizes and five radii. The legacy shadcn variant names keep their meaning.
- f5ada80: Breadcrumb is rethemed to HeroUI v2.8, with `light`, `solid` and `bordered` variants and `sm`, `md` and `lg` sizes on `BreadcrumbList`.
- a28e7e1: Rethemes Bubble to the HeroUI v2.8 look. Adds a `tone` prop and the `solid`, `flat`, `faded`, `bordered`, `light` and `shadow` variants, and the legacy variant names still work.
- 96e8b0d: ButtonGroup now matches HeroUI v2.8's joins: the outside corners keep the radius of the buttons' own size at both ends, so a group of small buttons is no longer rounded at 12px on one side. `ButtonGroupText` takes a `size` (`xs`, `sm`, `default`, `lg`) that matches the buttons' height and corners.
- 5bfae03: Card is rethemed to HeroUI v2.8, with `shadow` (`none`, `sm`, `md`, `lg`), `radius` (`none`, `sm`, `md`, `lg`), `isHoverable`, `isPressable`, `isBlurred`, `isDisabled` and `fullWidth`. The default look and every `data-slot` are unchanged.
- 81866d0: `Checkbox` is rethemed to HeroUI v2. It gains `size` (`sm`, `md`, `lg`) and `tone` props, the box fills with the tone when checked, and the check springs in. Reduced motion shows the end state at once.
- 11153e9: ContextMenu now matches HeroUI v2.8's DropdownMenu: a content1 popover with the medium shadow, 32px rounded rows with tonal hover, a `tone` prop on items, and shortcuts and section titles in the tokens' text steps.
- 5e0a303: `Dialog` is rethemed to the HeroUI v2 modal. It sits on `content1` at the large radius with a large shadow, takes HeroUI's `size` axis (`xs` to `full`, default `md`) and `backdrop` axis (`opaque`, `blur` or `transparent`), and carries the HeroUI padding in its header and footer. The close button is now a round, HeroUI-style control in the corner.
- 90f69fb: `Drawer` is rethemed to the HeroUI v2 drawer. It is now a flush panel on `content1` with a large shadow, rounding only the corners that face the page, instead of a floating card. Its handle is more visible, and it takes the same `backdrop` prop as `Dialog` (`opaque`, `blur` or `transparent`).
- 14b1a63: DropdownMenu now matches HeroUI v2.8: a content1 popover with the medium shadow, 32px rounded rows with tonal hover, a `tone` prop on items (with `variant="destructive"` still mapping to danger), and section titles and shortcuts in the tokens' text steps.
- b87fde6: Empty is rethemed to HeroUI v2.8: the icon is a 48px tonal tile on a 14px radius. `EmptyMedia` takes a `tone` prop (default, primary, secondary, success, warning, danger) that tints the tile.
- b26c9ab: `HoverCard` takes the rethemed popover surface: `content1` at the large radius with a medium shadow, in place of the ring, with text at the medium size. A new `showArrow` prop adds HeroUI's optional arrow.
- 4730763: Input OTP now matches HeroUI v2.8's: square slots in four looks (`variant`: `flat`, `faded`, `bordered`, `underlined`), with `tone`, `size` (`sm`, `md`, `lg`) and an invalid state from `aria-invalid`. The default is `flat` at `md`.
- 6481d53: Input now matches HeroUI v2.8's: four looks (`variant`: `flat`, `faded`, `bordered`, `underlined`) and three heights (`size`: `sm`, `default`, `lg`), the same as Select's trigger, so the two sit side by side. Invalid keeps its tint or danger border while focused.
- bb0daef: Rethemes Marker to a HeroUI-style chip. The default marker is now a pill with a `tone` and a `size` prop, and the `separator` and `border` variants are unchanged. Also fixes `className` being dropped on Marker.
- 30f48c2: Menubar now matches HeroUI v2.8: the bar sits on a default-100 well, triggers take a tonal fill when open, and its menus use the DropdownMenu popover, row, tone and shortcut styling.
- d32879f: Rethemes the Message Scroller button to HeroUI's floating look. The scroll button now uses Button's flat variant, adds a `tone` prop, and eases its entrance and exit with the motion tokens.
- 99ae179: NativeSelect now matches HeroUI v2.8: its control takes the Input variants (`flat`, `faded`, `bordered`, `underlined`) and sizes (`sm`, `default`, `lg`).
- 63214ec: Pagination is rethemed to HeroUI v2.8: rounded items, a solid active page that slides between pages, and `variant`, `tone` and `size` props. The legacy `ghost` and `outline` names still work.
- 4b0e920: `Popover` is rethemed to the HeroUI v2 popover. The panel sits on `content1` at the large radius with a medium shadow, in place of the ring, and its text is the medium size. A new `showArrow` prop adds HeroUI's optional arrow.
- 7eb7022: Progress now matches HeroUI v2.8's: a tinted, rounded track with `size` (`sm`, `md`, `lg`) and `tone` props. The default is `md`, so bars are thicker than before; leave `value` out for an indeterminate bar, which pulses where HeroUI's slides.
- 21dc481: `RadioGroup` is rethemed to HeroUI v2. Its items are rings that fill with the tone when selected, with a dot that springs in. It gains `size` (`sm`, `md`, `lg`) and `tone` props, set on the group or on an item. Reduced motion shows the end state at once.
- a048279: Select now matches HeroUI v2.8: its trigger takes the Input variants (`flat`, `faded`, `bordered`, `underlined`) and sizes (`sm`, `default`, `lg`), and its list is a popover surface with tonal rows.
- f6a7389: `Sheet` is rethemed to the HeroUI v2 drawer. The panel sits on `content1` with a large shadow and rounds only the corners that face the page, so it stays flush with its edge. Its close button matches `Dialog`'s, and it takes the same `backdrop` prop (`opaque`, `blur` or `transparent`).
- 533b229: Slider now matches HeroUI v2.8's: a tinted, rounded track, a filled range and a thumb with a white centre and a soft shadow. Adds `size` (`sm`, `md`, `lg`) and `tone` props.
- fd71f4c: Spinner now looks like HeroUI v2.8's: two quarter-rings turning on different curves, with `variant` (`default`, `simple`, `dots`), `size` (`sm`, `md`, `lg`) and `tone` props. Without them it is still a 16px spinner in the current text colour, so existing call sites are unchanged.
- 2e964f5: Switch is rethemed to HeroUI v2.8, with `tone` (`default`, `primary`, `secondary`, `success`, `warning`, `danger`), a new `lg` size, a thumb that widens while pressed, and a visible outline on the unchecked track. The `sm` and default sizes keep their existing names.
- 37997de: Table is rethemed to HeroUI v2.8: the wrapper is a content1 card with a soft shadow and large radius, header cells sit on a tinted surface with rounded ends, rows get a hover tint and a selected tint, and `Table` takes `isStriped` to tint every other row.
- a91ab4c: Textarea now matches HeroUI v2.8's: the four looks of Input (`variant`: `flat`, `faded`, `bordered`, `underlined`) and three sizes (`size`: `sm`, `default`, `lg`) that set the minimum height and text size. The box still grows with its text, and invalid keeps its danger border while focused.
- 8430feb: `ToggleGroup` is rethemed to HeroUI v2. It gains a `tone` prop, passed to every item, so one prop sets the colour of the whole group. Its items take the new `Toggle` shapes and sizes.
- 5233397: `Toggle` is rethemed to HeroUI v2. It gains `variant` (`light`, `flat`, `bordered`, `solid`) and `tone` props, named as Button's are, and a pressed toggle takes its tone. Sizes now match Button's. The legacy `default` and `outline` variants keep their look.
- a64874e: `Tooltip` is rethemed to the HeroUI v2 tooltip. It takes a `tone` prop (`foreground`, the default and the inverted look it always had; `default`; `primary`; `secondary`; `success`; `warning`; `danger`), a `size` prop (`sm`, `md`, `lg`), a large radius, and an optional `showArrow` prop. The arrow is off by default, as in HeroUI, so the tooltip has no arrow unless you ask for one. The coloured tones are tinted, so their text passes WCAG AA.

### Patch Changes

- 19f55d1: Solid danger surfaces with white text now pass WCAG AA. Danger buttons (`solid`, `shadow`, `destructive`), danger alerts, the active danger page in Pagination, pressed danger toggles and solid danger bubbles now use the new `bg-danger-solid` (6.06:1, previously 4.14:1). Dark-mode `danger-text` moves to the 500 step, so danger text passes on dark surfaces and tints. The theme also adds the `--motion-shimmer` token that Skeleton reads.
- 9347af6: Rethemes Attachment to a HeroUI Card-like tile. The tile sits on a content1 surface with a small shadow, the error state uses the danger tone, and the idle state is a dashed drop target.
- 9a264a4: Calendar now matches HeroUI v2.8's: its own raised surface, round 32px days, a solid primary circle for a selected day, the primary tint for a range's middle days, and today in primary text. Also fixes week numbers, which were `<td>` cells with `scope="row"` (invalid HTML) and are now row headers.
- a8fd3fb: Carousel's previous and next buttons are rethemed to HeroUI v2.8: they default to the Button's shadow variant in the default tone, with HeroUI's medium elevation.
- 614af7c: Chart's tooltip is rethemed to HeroUI v2.8: a content1 surface with HeroUI's medium elevation, 12px radius and no border. Legend text uses the default-600 step.
- 818483e: `Combobox` matches HeroUI v2.8's Autocomplete listbox: rows sit in a `gap-0.5` stack, group titles are `text-xs` at normal weight in the muted foreground, indented `pl-1` rather than `font-medium` and `px-2`, the empty state is a 40px top-aligned row, and the selected check is primary. Adds an `Empty` story.
- a2a7baf: Combobox now matches HeroUI v2.8's Autocomplete: a content1 popover with the medium shadow and 4px padding, 32px rows at 14px with an 8px radius and a tonal highlight, and muted group headings.
- 676107e: `Command` matches HeroUI v2.8's listbox: group titles are `text-xs` at normal weight in the muted foreground, indented `pl-1` rather than `font-medium` and `px-2`; rows sit in a `gap-0.5` stack; the empty state is a 40px top-aligned row like the listbox's empty content, not a centred block; and the selected check is primary. Adds an `Empty` story.
- 964f7eb: Command now matches HeroUI v2.8's listbox: a content1 surface, 32px rows at 14px with an 8px radius and a tonal highlight, and shortcuts and group headings in the same chips and text steps as the dropdown menus.
- 67a4f19: `Field`'s choice-card layout is rethemed to HeroUI v2. A card gets a 2px border and rounded corners. When its checkbox or radio is checked, it takes the primary border and a primary wash, as HeroUI's cards do. Cards with the old `has-data-checked` selectors never styled their checked state, so they now do.
- 63d76f9: Item is rethemed to HeroUI v2.8: an 8px radius, a `default` hover tint on links, 14px titles and a smaller default padding. The outline variant uses a softer border. `ItemGroup` no longer has `role="list"`, because its children are not list items, and its rows sit 2px apart as HeroUI's lists do.
- ea07c9c: Kbd is rethemed to HeroUI v2.8: a 24px default-100 key cap with 14px text, an 8px radius and a soft shadow. It keeps its inverted look inside tooltips.
- 4eeb022: `Label` is set at 14px, from 12px, to match HeroUI's form labels. Labels beside controls now read as text at the same size as the controls' own.
- b4b8028: Navigation Menu is rethemed to HeroUI v2.8: navbar-style links and triggers with a tonal hover, a semibold active link, and a raised popover panel.
- e830383: Rethemes Questionnaire to HeroUI's radio and checkbox card look. Choices are large-radius cards that take a primary-50 fill when selected, and the text answer uses the Input surface.
- b1d1cd7: Resizable's handle uses HeroUI's divider colour, a neutral grip that darkens on hover, and the standard focus outline.
- bac014a: Scroll Area's thumb uses HeroUI's neutral scale, and its viewport is now keyboard-focusable so a scrollable region can be scrolled with the keyboard.
- c8570cc: Separator uses HeroUI's divider colour, so rules are a little more visible on light and dark surfaces.
- 0d5fc55: Sidebar is rethemed to HeroUI v2.8: rounded menu items with a tonal hover and active state, medium-size menu items, medium-elevation floating surface, and the motion tokens for its open and close transitions. The API is unchanged.
- 9d1e6f2: Skeleton is rethemed to HeroUI v2.8: it is a content3 block on a 14px radius, with a highlight that sweeps across it. The sweep is replaced by a still block under reduced motion, and the loop length can be set with the `--motion-shimmer` variable.

## 0.1.3

### Patch Changes

- 3e6d0e5: `Stagger` now staggers. Its children animated in at the same moment, because `staggerChildren` only drives a child that declares no `animate` of its own and every `Reveal` declares one. Each `Reveal` inside a `Stagger` now delays itself by its position instead.

## 0.1.2

### Patch Changes

- d9c49c9: Toasts are now tinted by type: success, info, warning and error each take their tone's surface, border and text, instead of every toast sharing the neutral popover colour. Pass `richColors={false}` to `Toaster` for the old behaviour.

## 0.1.1

### Patch Changes

- 04366cc: The README says what the theme's stylesheet costs: it carries the classes for every component, about 28 KB gzipped.
