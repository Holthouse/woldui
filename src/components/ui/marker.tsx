import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * The default marker is now a HeroUI Chip: a pill on a tonal flat fill (100 for the
 * surface, 700 for the text), with a `tone` axis and a `size` axis, the same names Chip
 * and Button use. The `separator` and `border` variants are unchanged in shape. They are
 * timeline dividers, not chips, so they keep a plain muted line.
 *
 * Also a fix: the old code passed `className` into the cva call, where it was ignored, so
 * any class a caller passed to Marker was dropped. It is now merged with cn().
 *
 * Motion is CSS: the chip's colours ease on --motion-fast, and reduced motion removes it.
 */

const markerVariants = cva(
  "group/marker relative flex min-w-0 items-center gap-1.5 text-left leading-snug [&_svg:not([class*='size-'])]:size-3.5 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default:
          "w-fit max-w-full rounded-full font-medium transition-colors duration-[var(--motion-fast)] ease-[var(--motion-ease-out)] motion-reduce:transition-none",
        separator:
          "w-full min-h-4 text-xs/relaxed text-muted-foreground before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
        border: "w-full min-h-4 border-b border-border pb-2 text-xs/relaxed text-muted-foreground",
      },
      tone: {
        default: "",
        primary: "",
        secondary: "",
        success: "",
        warning: "",
        danger: "",
      },
      size: {
        sm: "",
        md: "",
      },
    },
    compoundVariants: [
      // Chip sizes, on the default variant only.
      { variant: "default", size: "sm", class: "h-6 px-2.5 text-xs" },
      { variant: "default", size: "md", class: "h-7 px-3 text-sm" },

      // Chip tones: 100 is the fill, 700 the text, the same pair Badge and flat Button use.
      { variant: "default", tone: "default", class: "bg-default-100 text-default-700" },
      { variant: "default", tone: "primary", class: "bg-primary-100 text-primary-700" },
      { variant: "default", tone: "secondary", class: "bg-secondary-100 text-secondary-700" },
      { variant: "default", tone: "success", class: "bg-success-100 text-success-700" },
      { variant: "default", tone: "warning", class: "bg-warning-100 text-warning-700" },
      { variant: "default", tone: "danger", class: "bg-danger-100 text-danger-700" },
    ],
    defaultVariants: {
      variant: "default",
      tone: "default",
      size: "sm",
    },
  }
)

function Marker({
  className,
  variant = "default",
  tone = "default",
  size = "sm",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof markerVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="marker"
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      className={cn(markerVariants({ variant, tone, size }), className)}
      {...props}
    />
  )
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        "size-3.5 shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
