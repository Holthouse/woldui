"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Toggle as TogglePrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * A toggle is a button that stays pressed, so it takes Button's two axes: `variant` (the
 * shape) and `tone` (the colour), with the same names and the same palette. A pressed
 * toggle takes the tone; an unpressed one takes the shape's resting look.
 *
 * The legacy shadcn names `default` and `outline` are kept with their neutral muted look,
 * because they are the existing API. Their tone is ignored. Sizes follow Button's scale,
 * so a toggle sits level with a button in a toolbar: a deliberate density change from the
 * old 28px default.
 *
 * Pressed is `data-state=on`, which Radix sets. The compound classes below are written out
 * in full, not built by interpolation, because Tailwind only generates the utilities it
 * finds as literal text in the source.
 */

const toggleVariants = cva(
  [
    "group/toggle relative inline-flex shrink-0 items-center justify-center gap-2",
    "border-2 border-transparent bg-clip-padding font-medium whitespace-nowrap select-none outline-none",
    "transition-[transform,background-color,border-color,color,opacity] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "active:scale-[var(--motion-press-scale)]",
    "motion-reduce:transition-none motion-reduce:active:scale-100",
    "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        // Legacy shadcn names, kept for their neutral muted look.
        default: "bg-transparent hover:bg-muted hover:text-foreground data-[state=on]:bg-muted",
        outline: "border-input bg-transparent hover:bg-muted data-[state=on]:bg-muted",
        // HeroUI shapes. Their colours come from the compound variants below.
        light: "bg-transparent",
        flat: "",
        bordered: "bg-transparent",
        solid: "",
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
        sm: "h-8 rounded-sm px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-10 rounded-md px-4 text-sm [&_svg:not([class*='size-'])]:size-4",
        lg: "h-12 rounded-lg px-6 text-base [&_svg:not([class*='size-'])]:size-5",
      },
    },

    compoundVariants: [
      // --- light: tinted only on hover and while pressed ----------------------
      { variant: "light", tone: "default", class: "text-foreground hover:bg-default-100 data-[state=on]:bg-default-100 data-[state=on]:text-foreground" },
      { variant: "light", tone: "primary", class: "text-primary-text hover:bg-primary-50 data-[state=on]:bg-primary-50 data-[state=on]:text-primary-text" },
      { variant: "light", tone: "secondary", class: "text-secondary-text hover:bg-secondary-50 data-[state=on]:bg-secondary-50 data-[state=on]:text-secondary-text" },
      { variant: "light", tone: "success", class: "text-success-text hover:bg-success-50 data-[state=on]:bg-success-50 data-[state=on]:text-success-text" },
      { variant: "light", tone: "warning", class: "text-warning-text hover:bg-warning-50 data-[state=on]:bg-warning-50 data-[state=on]:text-warning-text" },
      { variant: "light", tone: "danger", class: "text-danger-text hover:bg-danger-50 data-[state=on]:bg-danger-50 data-[state=on]:text-danger-text" },

      // --- flat: always tinted; pressed takes the full tone -------------------
      { variant: "flat", tone: "default", class: "bg-default-100 text-default-700 hover:bg-default-200 data-[state=on]:bg-default-300 data-[state=on]:text-foreground" },
      { variant: "flat", tone: "primary", class: "bg-primary-100 text-primary-700 hover:bg-primary-200 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground" },
      { variant: "flat", tone: "secondary", class: "bg-secondary-100 text-secondary-700 hover:bg-secondary-200 data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground" },
      { variant: "flat", tone: "success", class: "bg-success-100 text-success-700 hover:bg-success-200 data-[state=on]:bg-success data-[state=on]:text-success-foreground" },
      { variant: "flat", tone: "warning", class: "bg-warning-100 text-warning-700 hover:bg-warning-200 data-[state=on]:bg-warning data-[state=on]:text-warning-foreground" },
      { variant: "flat", tone: "danger", class: "bg-danger-100 text-danger-700 hover:bg-danger-200 data-[state=on]:bg-danger-600 data-[state=on]:text-danger-foreground dark:data-[state=on]:bg-danger-300" },

      // --- bordered: outlined at rest; pressed takes the tone's border and wash
      { variant: "bordered", tone: "default", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-default-500 data-[state=on]:bg-default-100" },
      { variant: "bordered", tone: "primary", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-primary data-[state=on]:bg-primary-50 data-[state=on]:text-primary-text" },
      { variant: "bordered", tone: "secondary", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-secondary data-[state=on]:bg-secondary-50 data-[state=on]:text-secondary-text" },
      { variant: "bordered", tone: "success", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-success data-[state=on]:bg-success-50 data-[state=on]:text-success-text" },
      { variant: "bordered", tone: "warning", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-warning data-[state=on]:bg-warning-50 data-[state=on]:text-warning-text" },
      { variant: "bordered", tone: "danger", class: "border-default-500 text-foreground hover:bg-default-100 data-[state=on]:border-danger data-[state=on]:bg-danger-50 data-[state=on]:text-danger-text" },

      // --- solid: grey at rest; pressed fills with the tone -------------------
      { variant: "solid", tone: "default", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-default-300 data-[state=on]:text-foreground" },
      { variant: "solid", tone: "primary", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-primary data-[state=on]:text-primary-foreground" },
      { variant: "solid", tone: "secondary", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground" },
      { variant: "solid", tone: "success", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-success data-[state=on]:text-success-foreground" },
      { variant: "solid", tone: "warning", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-warning data-[state=on]:text-warning-foreground" },
      { variant: "solid", tone: "danger", class: "bg-default-200 text-foreground hover:opacity-[var(--motion-hover-opacity)] data-[state=on]:bg-danger-600 data-[state=on]:text-danger-foreground dark:data-[state=on]:bg-danger-300" },
    ],

    defaultVariants: {
      variant: "default",
      tone: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  tone = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      className={cn(toggleVariants({ variant, tone, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
