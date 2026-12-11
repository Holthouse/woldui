"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { CheckIcon, MinusIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's checkbox is a rounded box with a 2px border that fills with the tone colour
 * when checked, and a check glyph that springs in. Three things here follow it:
 *
 * 1. Sizes (sm / md / lg) and tones (default, primary, …) are cva axes, named as Button
 *    names them. The radius is a fraction of --radius, as HeroUI's is of its own, so the
 *    box stays proportionate at every size.
 *
 * 2. The check is always mounted and animated by its data-state, rather than mounted only
 *    when checked. Mounting it would have nothing to animate from. Reduced motion cuts the
 *    transition, so the end state appears at once.
 *
 * 3. Invalid state uses aria-invalid, which is what the Field error contract already
 *    emits, so no caller has to pass a second prop.
 */

const checkboxVariants = cva(
  [
    "peer group/checkbox relative inline-flex shrink-0 items-center justify-center",
    // default-500, not default-300: the box is the only sign of state, so its boundary
    // needs 3:1 against the page (WCAG 1.4.11). default-300 measures 1.48:1; this 4.83:1.
    "border-2 border-default-500 bg-transparent outline-none",
    "transition-[background-color,border-color,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "active:scale-[var(--motion-press-scale)]",
    "motion-reduce:transition-none motion-reduce:active:scale-100",
    "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "data-[state=unchecked]:hover:bg-default-100",
    "aria-invalid:border-danger",
  ],
  {
    variants: {
      size: {
        sm: "size-4 rounded-[calc(var(--radius)*0.5)] [&_svg]:size-3",
        md: "size-5 rounded-[calc(var(--radius)*0.6)] [&_svg]:size-3.5",
        lg: "size-6 rounded-[calc(var(--radius)*0.7)] [&_svg]:size-4",
      },
      tone: {
        default: "",
        primary: "",
        secondary: "",
        success: "",
        warning: "",
        danger: "",
      },
    },
    compoundVariants: [
      { tone: "default", class: "data-[state=checked]:border-default-500 data-[state=checked]:bg-default-500 data-[state=checked]:text-default-foreground data-[state=indeterminate]:border-default-500 data-[state=indeterminate]:bg-default-500 data-[state=indeterminate]:text-default-foreground" },
      { tone: "primary", class: "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground" },
      { tone: "secondary", class: "data-[state=checked]:border-secondary data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground data-[state=indeterminate]:border-secondary data-[state=indeterminate]:bg-secondary data-[state=indeterminate]:text-secondary-foreground" },
      { tone: "success", class: "data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=checked]:text-success-foreground data-[state=indeterminate]:border-success data-[state=indeterminate]:bg-success data-[state=indeterminate]:text-success-foreground" },
      { tone: "warning", class: "data-[state=checked]:border-warning data-[state=checked]:bg-warning data-[state=checked]:text-warning-foreground data-[state=indeterminate]:border-warning data-[state=indeterminate]:bg-warning data-[state=indeterminate]:text-warning-foreground" },
      { tone: "danger", class: "data-[state=checked]:border-danger data-[state=checked]:bg-danger data-[state=checked]:text-danger-foreground data-[state=indeterminate]:border-danger data-[state=indeterminate]:bg-danger data-[state=indeterminate]:text-danger-foreground" },
    ],
    defaultVariants: {
      size: "md",
      tone: "primary",
    },
  }
)

function Checkbox({
  className,
  size = "md",
  tone = "primary",
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-size={size}
      data-tone={tone}
      className={cn(checkboxVariants({ size, tone }), className)}
      {...props}
    >
      {/*
       * forceMount keeps the indicator in the tree so its state change animates. The
       * spring is a cubic-bezier with overshoot: the glyph lands slightly past full size and
       * settles back. Under reduced motion there is no transition, so it simply appears.
       */}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        forceMount
        className={cn(
          "group/indicator grid place-content-center text-current",
          "scale-50 opacity-0 transition-[transform,opacity] duration-[var(--motion-fast)] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          "data-[state=checked]:scale-100 data-[state=checked]:opacity-100",
          "data-[state=indeterminate]:scale-100 data-[state=indeterminate]:opacity-100",
          "motion-reduce:transition-none"
        )}
      >
        <CheckIcon className="group-data-[state=indeterminate]/indicator:hidden" />
        <MinusIcon className="hidden group-data-[state=indeterminate]/indicator:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, checkboxVariants }
