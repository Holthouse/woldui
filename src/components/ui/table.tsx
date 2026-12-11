"use client"

import * as React from "react"
import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's table is a card: a content1 surface with a soft shadow and a large radius, a
 * header row on the default-100 tint with rounded ends, and no rules between rows. The
 * separation comes from a hover tint and from stripes, not borders.
 *
 * Three additions, named as HeroUI names them:
 *
 * - `isStriped` on <Table>: odd body rows take the default-100 tint at 60%. default-50
 *   would be the card colour itself in dark mode, so the stripe would disappear there. It is a prop, not a
 *   class on each row, because a row cannot know its own position in the body.
 * - Row selection is `data-state="selected"`, as before, now rendered as default-200.
 * - Striped selected rows keep the selected tint. The group-data selector on the
 *   selection rule is more specific than the stripe, so it wins when both apply.
 *
 * Header text is default-600, not muted-foreground: the header sits on default-100, and
 * muted-foreground on that surface is the known 4.13:1 gap in the theme.
 */

function Table({
  className,
  isStriped = false,
  ...props
}: React.ComponentProps<"table"> & { isStriped?: boolean }) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-lg bg-content1 shadow-small"
    >
      <table
        data-slot="table"
        data-striped={isStriped}
        className={cn(
          "group/table w-full caption-bottom text-sm",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-default-100/60 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "transition-colors duration-[var(--motion-fast)] ease-[var(--motion-ease-out)] hover:bg-default-100 has-aria-expanded:bg-default-100 data-[state=selected]:bg-default-200 group-data-[striped=true]/table:odd:bg-default-100/60 group-data-[striped=true]/table:data-[state=selected]:bg-default-200",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 bg-default-100 px-3 text-start align-middle text-xs font-semibold whitespace-nowrap text-default-600 first:rounded-s-lg last:rounded-e-lg [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 py-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
