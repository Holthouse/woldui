"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's radio is a ring that fills with the tone when selected, and a dot inside it
 * that springs in. As with Checkbox:
 *
 * 1. `size` and `tone` are cva axes named as Button names them. They can be set on the
 *    group or on each item; an item's own prop wins. The group passes them through
 *    context, so a whole group re-tones with one prop.
 *
 * 2. The dot stays mounted and animates by its data-state. Reduced motion cuts the
 *    transition, so the end state appears at once.
 *
 * 3. The ring's border is default-500, not HeroUI's default-300, for the same reason as
 *    Checkbox: the ring is the only sign of state, so it needs 3:1 against the page
 *    (WCAG 1.4.11). default-300 measures 1.48:1; default-500 measures 4.83:1.
 */

type RadioSize = "sm" | "md" | "lg"
type RadioTone =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"

const RadioContext = React.createContext<{
  size?: RadioSize
  tone?: RadioTone
}>({})

const radioGroupItemVariants = cva(
  [
    "group/radio-group-item peer relative inline-flex shrink-0 items-center justify-center",
    "rounded-full border-2 border-default-500 bg-transparent outline-none",
    "transition-[background-color,border-color,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "active:scale-[var(--motion-press-scale)]",
    "motion-reduce:transition-none motion-reduce:active:scale-100",
    "focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "data-[state=unchecked]:hover:bg-default-100",
    "aria-invalid:border-danger",
    "group-has-[:focus-visible]/field-label:ring-0",
  ],
  {
    variants: {
      size: {
        sm: "size-4",
        md: "size-5",
        lg: "size-6",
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
      { tone: "default", class: "data-[state=checked]:border-default-500 data-[state=checked]:bg-default-500 data-[state=checked]:text-default-foreground" },
      { tone: "primary", class: "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" },
      { tone: "secondary", class: "data-[state=checked]:border-secondary data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground" },
      { tone: "success", class: "data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=checked]:text-success-foreground" },
      { tone: "warning", class: "data-[state=checked]:border-warning data-[state=checked]:bg-warning data-[state=checked]:text-warning-foreground" },
      { tone: "danger", class: "data-[state=checked]:border-danger data-[state=checked]:bg-danger data-[state=checked]:text-danger-foreground" },
    ],
    defaultVariants: {
      size: "md",
      tone: "primary",
    },
  }
)

const dotSize: Record<RadioSize, string> = {
  sm: "size-1.5",
  md: "size-2",
  lg: "size-2.5",
}

function RadioGroup({
  className,
  size,
  tone,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  size?: RadioSize
  tone?: RadioTone
}) {
  return (
    <RadioContext.Provider value={{ size, tone }}>
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        className={cn("grid w-full gap-3", className)}
        {...props}
      />
    </RadioContext.Provider>
  )
}

function RadioGroupItem({
  className,
  size,
  tone,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> &
  VariantProps<typeof radioGroupItemVariants>) {
  const group = React.useContext(RadioContext)
  const resolvedSize = size ?? group.size ?? "md"
  const resolvedTone = tone ?? group.tone ?? "primary"

  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      data-size={resolvedSize}
      data-tone={resolvedTone}
      className={cn(
        radioGroupItemVariants({ size: resolvedSize, tone: resolvedTone }),
        className
      )}
      {...props}
    >
      {/*
       * forceMount keeps the dot in the tree so its state change animates. The spring
       * overshoots slightly and settles. Under reduced motion it simply appears.
       */}
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        forceMount
        className="group/indicator grid place-content-center"
      >
        <span
          className={cn(
            "block rounded-full bg-current",
            dotSize[resolvedSize],
            "scale-0 opacity-0 transition-[transform,opacity] duration-[var(--motion-fast)] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            "group-data-[state=checked]/indicator:scale-100 group-data-[state=checked]/indicator:opacity-100",
            "motion-reduce:transition-none"
          )}
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
