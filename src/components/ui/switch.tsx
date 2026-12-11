"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Switch (toggle.ts in @heroui/theme@2.4.26) is a track of three sizes, with a
 * white thumb that slides across it. The selected track takes the tone (`tone`, HeroUI's
 * `color`). The unselected track is the neutral default-200 step.
 *
 * Differences from HeroUI:
 *
 * - The state is read from Radix's `data-state`, not from a `data-selected` or
 *   `data-checked` attribute that globals.css does not define.
 * - The unselected track has a 1px inset ring in default-500 (4.83:1 on white). HeroUI
 *   relies on the default-200 fill alone, which measures 1.2:1 and fails WCAG 1.4.11's
 *   3:1 for the state boundary. The ring is a box-shadow, so it does not move the thumb.
 * - The thumb is primary-foreground (white in both modes). HeroUI's thumb is white in
 *   every mode, and `background` is black in dark mode, so it cannot stand in for it.
 * - The thumb moves by a logical margin (`ms-*`), as HeroUI does, not a translate, so
 *   it slides toward the end of the track in both directions under `dir="rtl"`.
 * - Pressing widens the thumb, as HeroUI does. The margin changes with the width, so
 *   the thumb's far edge stays fixed.
 * - The spring curve is inline, not a token, because the theme has no spring easing
 *   yet. See docs/guidelines.md#motion.
 */

const switchVariants = cva(
  [
    "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent p-1 outline-none",
    "transition-colors duration-[var(--motion-base)] motion-reduce:transition-none",
    "after:absolute after:-inset-x-3 after:-inset-y-2",
    "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
    "group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
    "data-[state=unchecked]:bg-default-200 data-[state=unchecked]:ring-1 data-[state=unchecked]:ring-inset data-[state=unchecked]:ring-default-500",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-6 w-10",
        default: "h-7 w-12",
        lg: "h-8 w-14",
      },
      tone: {
        default: "data-[state=checked]:bg-default-400",
        primary: "data-[state=checked]:bg-primary",
        secondary: "data-[state=checked]:bg-secondary",
        success: "data-[state=checked]:bg-success",
        warning: "data-[state=checked]:bg-warning",
        danger: "data-[state=checked]:bg-danger",
      },
    },
    defaultVariants: {
      size: "default",
      tone: "primary",
    },
  }
)

const thumbVariants = cva(
  [
    "pointer-events-none block rounded-full bg-primary-foreground shadow-small ring-0",
    // A spring rather than a linear slide: the thumb settles instead of stopping dead.
    "transition-[margin,width] duration-[var(--motion-base)] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      size: {
        sm: "size-4 group-data-[state=checked]/switch:ms-4 group-active/switch:w-5 group-data-[state=checked]/switch:group-active/switch:ms-3",
        default:
          "size-5 group-data-[state=checked]/switch:ms-5 group-active/switch:w-6 group-data-[state=checked]/switch:group-active/switch:ms-4",
        lg: "size-6 group-data-[state=checked]/switch:ms-6 group-active/switch:w-7 group-data-[state=checked]/switch:group-active/switch:ms-5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function Switch({
  className,
  size = "default",
  tone = "primary",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default" | "lg"
  tone?: "default" | "primary" | "secondary" | "success" | "warning" | "danger"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-tone={tone}
      className={cn(switchVariants({ size, tone }), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(thumbVariants({ size }))}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
