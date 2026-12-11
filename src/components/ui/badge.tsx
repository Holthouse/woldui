import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Chip (the closest v2 component to a badge) has a shape (`variant`), a colour
 * (`tone`, HeroUI's `color`) and a size. The shape is the grid below: solid, bordered,
 * light, flat, faded, shadow and dot, each in six tones.
 *
 * Two things differ from HeroUI:
 *
 * 1. The axis is `tone`, not `color`, because a <span> already has a native `color`
 *    attribute and Badge spreads span props. See button.tsx for the same decision.
 * 2. The legacy shadcn names (`default`, `primary`, `success`, `warning`, `secondary`,
 *    `destructive`, `outline`, `ghost`, `link`) keep their meaning. `ghost` is borderless
 *    and `outline` is bordered, as they were before this rethemed.
 *
 * Text in a tone uses the `-text` tokens (`text-primary-text`, …). A tone used as a
 * surface uses the step that carries its foreground. Danger is the exception: `danger`
 * as a solid surface uses `danger-600` with `text-background`, which is white in light
 * mode and black in dark. White on `danger-600` passes in light, and the dark step is
 * too pale for white text, so the foreground flips with the theme.
 */

const badgeVariants = cva(
  [
    "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap",
    "border border-transparent font-medium select-none",
    "transition-[background-color,border-color,color,opacity,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "motion-reduce:transition-none",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3!",
  ],
  {
    variants: {
      variant: {
        // --- HeroUI shapes ---------------------------------------------------
        solid: "",
        bordered: "border-2 bg-transparent",
        light: "bg-transparent",
        flat: "",
        faded: "border-2",
        shadow: "",
        dot: "border-2 border-default bg-transparent text-foreground before:size-2 before:shrink-0 before:rounded-full before:content-['']",

        // --- Legacy shadcn names, kept on their original meaning -------------
        default: "bg-primary text-primary-foreground [a]:hover:opacity-[var(--motion-hover-opacity)]",
        primary: "bg-primary-100 text-primary-700 [a]:hover:bg-primary-200",
        success: "bg-success-100 text-success-700 [a]:hover:bg-success-200",
        warning: "bg-warning-100 text-warning-700 [a]:hover:bg-warning-200",
        secondary: "bg-secondary-100 text-secondary-700 [a]:hover:bg-secondary-200",
        destructive: "bg-danger-100 text-danger-700 [a]:hover:bg-danger-200",
        outline: "border-default-300 bg-transparent text-foreground [a]:hover:bg-default-100",
        ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "bg-transparent text-primary-text underline-offset-4 hover:underline",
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
        sm: "h-6 px-2.5 text-xs",
        md: "h-7 px-3 text-sm",
        lg: "h-8 px-3.5 text-base",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    compoundVariants: [
      // --- solid ---------------------------------------------------------------
      { variant: "solid", tone: "default", class: "bg-default text-default-foreground" },
      { variant: "solid", tone: "primary", class: "bg-primary text-primary-foreground" },
      { variant: "solid", tone: "secondary", class: "bg-secondary text-secondary-foreground" },
      { variant: "solid", tone: "success", class: "bg-success text-success-foreground" },
      { variant: "solid", tone: "warning", class: "bg-warning text-warning-foreground" },
      { variant: "solid", tone: "danger", class: "bg-danger-solid text-danger-foreground" },

      // --- shadow --------------------------------------------------------------
      { variant: "shadow", tone: "default", class: "bg-default text-default-foreground shadow-lg shadow-default/50" },
      { variant: "shadow", tone: "primary", class: "bg-primary text-primary-foreground shadow-lg shadow-primary/40" },
      { variant: "shadow", tone: "secondary", class: "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40" },
      { variant: "shadow", tone: "success", class: "bg-success text-success-foreground shadow-lg shadow-success/40" },
      { variant: "shadow", tone: "warning", class: "bg-warning text-warning-foreground shadow-lg shadow-warning/40" },
      { variant: "shadow", tone: "danger", class: "bg-danger-solid text-danger-foreground shadow-lg shadow-danger/40" },

      // --- bordered ------------------------------------------------------------
      { variant: "bordered", tone: "default", class: "border-default text-foreground" },
      { variant: "bordered", tone: "primary", class: "border-primary text-primary-text" },
      { variant: "bordered", tone: "secondary", class: "border-secondary text-secondary-text" },
      { variant: "bordered", tone: "success", class: "border-success text-success-text" },
      { variant: "bordered", tone: "warning", class: "border-warning text-warning-text" },
      { variant: "bordered", tone: "danger", class: "border-danger text-danger-text" },

      // --- light ---------------------------------------------------------------
      { variant: "light", tone: "default", class: "text-foreground" },
      { variant: "light", tone: "primary", class: "text-primary-text" },
      { variant: "light", tone: "secondary", class: "text-secondary-text" },
      { variant: "light", tone: "success", class: "text-success-text" },
      { variant: "light", tone: "warning", class: "text-warning-text" },
      { variant: "light", tone: "danger", class: "text-danger-text" },

      // --- flat (tinted, built from the 100 and 700 steps) ---------------------
      { variant: "flat", tone: "default", class: "bg-default-100 text-default-700" },
      { variant: "flat", tone: "primary", class: "bg-primary-100 text-primary-700" },
      { variant: "flat", tone: "secondary", class: "bg-secondary-100 text-secondary-700" },
      { variant: "flat", tone: "success", class: "bg-success-100 text-success-700" },
      { variant: "flat", tone: "warning", class: "bg-warning-100 text-warning-700" },
      { variant: "flat", tone: "danger", class: "bg-danger-100 text-danger-700" },

      // --- faded ---------------------------------------------------------------
      { variant: "faded", tone: "default", class: "border-default-200 bg-default-100 text-default-700" },
      { variant: "faded", tone: "primary", class: "border-default-200 bg-default-100 text-primary-700" },
      { variant: "faded", tone: "secondary", class: "border-default-200 bg-default-100 text-secondary-700" },
      { variant: "faded", tone: "success", class: "border-default-200 bg-default-100 text-success-700" },
      { variant: "faded", tone: "warning", class: "border-default-200 bg-default-100 text-warning-700" },
      { variant: "faded", tone: "danger", class: "border-default-200 bg-default-100 text-danger-700" },

      // --- dot (the dot is the tone, the text stays neutral) -------------------
      { variant: "dot", tone: "default", class: "before:bg-default-400" },
      { variant: "dot", tone: "primary", class: "before:bg-primary" },
      { variant: "dot", tone: "secondary", class: "before:bg-secondary" },
      { variant: "dot", tone: "success", class: "before:bg-success" },
      { variant: "dot", tone: "warning", class: "before:bg-warning" },
      { variant: "dot", tone: "danger", class: "before:bg-danger" },
    ],
    defaultVariants: {
      variant: "default",
      tone: "default",
      size: "sm",
      radius: "full",
    },
  }
)

function Badge({
  className,
  variant = "default",
  tone = "default",
  size = "sm",
  radius = "full",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      className={cn(badgeVariants({ variant, tone, size, radius }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
