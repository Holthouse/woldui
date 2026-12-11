"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { LayoutGroup, motion, useReducedMotion } from "motion/react"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import { spring } from "@woldui/react/lib/motion/tokens"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Pagination is a row of rounded items with one active item. The active item
 * is not a border or a tinted ghost: it is a solid tone that SLIDES from the previous
 * page to the next, so the eye follows the move. That slide is a shared-layout
 * transition between sibling links, which CSS cannot express, so it is a Framer Motion
 * `layoutId` inside a LayoutGroup, the same technique TabsList uses.
 *
 * `variant` (shape), `tone` (colour) and `size` are the HeroUI axes, named as Button
 * names them. The legacy shadcn names `ghost` and `outline` still work, because the
 * previous PaginationLink was built on Button and call sites may pass them through.
 */

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  const id = React.useId()

  // LayoutGroup scopes the cursor's layoutId to this list, so two paginations on one
  // page do not slide their cursors into each other.
  return (
    <LayoutGroup id={id}>
      <ul
        data-slot="pagination-content"
        className={cn("flex items-center gap-1", className)}
        {...props}
      />
    </LayoutGroup>
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

const paginationLinkVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-1 isolate",
    "box-border rounded-md font-medium whitespace-nowrap select-none",
    "text-foreground no-underline outline-none",
    "transition-[transform,background-color,color,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "active:scale-[var(--motion-press-scale)]",
    "motion-reduce:transition-none motion-reduce:active:scale-100",
    "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        flat: "bg-default-100 hover:bg-default-200 active:bg-default-300",
        light: "bg-transparent hover:bg-default-100 active:bg-default-200",
        bordered:
          "border-2 border-default-300 bg-transparent hover:bg-default-100 active:bg-default-200",
        faded:
          "border-2 border-default-200 bg-default-50 hover:bg-default-100 active:bg-default-200",

        // Legacy shadcn names. `ghost` is borderless and tonal, as in Button.
        ghost: "bg-transparent hover:bg-default-100 active:bg-default-200",
        outline:
          "border-2 border-default-300 bg-transparent hover:bg-default-100 active:bg-default-200",
      },
      size: {
        sm: "h-8 min-w-8 px-1 text-xs",
        md: "h-9 min-w-9 px-2 text-sm",
        lg: "h-10 min-w-10 px-2 text-base",
        // Legacy sizes from the Button-based link. They render as md.
        default: "h-9 min-w-9 px-2 text-sm",
        icon: "h-9 min-w-9 px-2 text-sm",
      },
    },
    defaultVariants: {
      variant: "flat",
      size: "md",
    },
  }
)

/*
 * The solid tone of the active item. The cursor takes the fill and the link takes the
 * foreground, so the text sits on the cursor. A solid fill is legible with its own
 * foreground token, so no -text token is needed here.
 */
const cursorFill = {
  default: "bg-default-300",
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger-solid",
} as const

const activeText = {
  default: "text-default-foreground",
  primary: "text-primary-foreground",
  secondary: "text-secondary-foreground",
  success: "text-success-foreground",
  warning: "text-warning-foreground",
  danger: "text-danger-foreground",
} as const

type PaginationTone = keyof typeof cursorFill

type PaginationLinkProps = {
  isActive?: boolean
  tone?: PaginationTone
} & VariantProps<typeof paginationLinkVariants> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive = false,
  variant = "flat",
  size = "md",
  tone = "primary",
  children,
  ...props
}: PaginationLinkProps) {
  const reduced = useReducedMotion()

  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      className={cn(
        paginationLinkVariants({ variant, size }),
        isActive && [
          "border-transparent bg-transparent hover:bg-transparent active:bg-transparent",
          activeText[tone],
        ],
        className
      )}
      {...props}
    >
      {isActive && (
        /*
         * Rendered only for the active link and not wrapped in AnimatePresence: the
         * cursor is handed from one link to the next, so the outgoing one unmounts in
         * the same commit as the incoming one mounts and layoutId animates the gap.
         */
        <motion.span
          layoutId="pagination-cursor"
          aria-hidden="true"
          data-slot="pagination-cursor"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]",
            cursorFill[tone]
          )}
          transition={reduced ? { duration: 0 } : spring.snappy}
        />
      )}
      {children}
    </a>
  )
}

function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn("pl-2", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  text = "Next",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn("pr-2", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex h-9 min-w-9 items-center justify-center text-default-400 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
