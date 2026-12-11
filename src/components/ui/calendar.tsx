"use client"

import * as React from "react"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "@woldui/react/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2.8 calendar. See docs/guidelines.md#theme.
 *
 * HeroUI gives the calendar a surface of its own: `content1`, `shadow-small` and the
 * large radius, with the month and the previous/next buttons in a header above the grid.
 * The days are round, 32px cells (HeroUI's `w-8 h-8`), so a selected day is a solid
 * primary circle, a range's middle days are the primary tint as a continuous band, and
 * today is shown in primary text rather than a grey block.
 *
 * Three things here are not HeroUI's and are kept on purpose:
 *
 * 1. `buttonVariant` still sets the look of the previous/next buttons. Its default is the
 *    legacy `ghost`, which is borderless, as in the other generated components.
 * 2. The range band runs in the logical direction (`rounded-s-full`, `after:end-0`), so it
 *    is correct in RTL without a second set of classes. The arrows flip in RTL as before.
 * 3. Day text uses the `--*-text` steps where it is coloured, so it meets AA. Today's
 *    primary text is `primary-text` (primary-600), not the fill.
 *
 * Motion is CSS. A day's colours ease over `--motion-fast`, and under reduced motion they
 * are instant.
 */

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar rounded-lg bg-content1 p-3 shadow-small [--cell-radius:var(--radius-md)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=card-content]:shadow-none in-data-[slot=popover-content]:bg-transparent in-data-[slot=popover-content]:shadow-none",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-2", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-full p-0 text-default-500 select-none aria-disabled:opacity-50 hover:text-foreground",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-full p-0 text-default-500 select-none aria-disabled:opacity-50 hover:text-foreground",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-(--cell-radius)",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "text-small font-medium text-default-500 select-none",
          captionLayout === "label"
            ? ""
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm text-foreground [&>svg]:size-3.5 [&>svg]:text-default-500",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) text-small font-medium text-default-500 select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-small text-default-500 select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full p-0 text-center select-none",
          defaultClassNames.day
        ),
        range_start: cn(
          "relative isolate z-0 rounded-s-full bg-primary-50 after:absolute after:inset-y-0 after:end-0 after:w-1/2 after:bg-primary-50",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none bg-primary-50", defaultClassNames.range_middle),
        range_end: cn(
          "relative isolate z-0 rounded-e-full bg-primary-50 after:absolute after:inset-y-0 after:start-0 after:w-1/2 after:bg-primary-50",
          defaultClassNames.range_end
        ),
        today: cn("text-primary-text", defaultClassNames.today),
        outside: cn(
          "text-default-500 aria-selected:text-default-500",
          defaultClassNames.outside
        ),
        disabled: cn("text-default-300", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon className={cn("size-4", className)} {...props} />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          // A week number is the row's header, so it is a <th>. A <td> with scope="row" is
          // invalid HTML, and axe flags it.
          return (
            <th {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </th>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-today={modifiers.today}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        // A round, 32px day. The text is set by the state below, not by the button's own variant.
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-full border-0 font-normal leading-none text-foreground transition-[background-color,color] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)] motion-reduce:transition-none",
        "hover:bg-primary-50 hover:text-primary-text",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-2 group-data-[focused=true]/day:ring-ring/50",
        // Today: primary text, unless the day is selected (the selection's text wins).
        "data-[today=true]:text-primary-text",
        // Range middle: the tint, as a flat band with square ends so the band joins up.
        "data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-primary-50 data-[range-middle=true]:text-foreground data-[range-middle=true]:hover:bg-primary-100",
        // Range ends: the solid circle, rounded on the outside edge only.
        "data-[range-start=true]:rounded-s-full data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:hover:bg-primary",
        "data-[range-end=true]:rounded-e-full data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:hover:bg-primary",
        // A single selected day: a solid primary circle.
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-primary",
        // Today on a selected day keeps the selection's text. Two attributes, so it beats the
        // today rule whatever order the stylesheet puts them in.
        "data-[today=true]:data-[selected-single=true]:text-primary-foreground data-[today=true]:data-[range-start=true]:text-primary-foreground data-[today=true]:data-[range-end=true]:text-primary-foreground",
        "data-[disabled=true]:text-default-300 data-[disabled=true]:hover:bg-transparent",
        "[&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
