"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI has no chat bubble, so this borrows its grammar rather than a component: a
 * surface in one of six tones, in the same variant axes Button uses (solid, flat, faded,
 * bordered, light, shadow), and the same `tone` naming. The sent bubble is solid primary;
 * the received one is flat default, which is default-100, as in the HeroUI tonal look.
 *
 * The surface lives on BubbleContent, not on Bubble, so the variant is carried by a
 * context that Bubble provides. The earlier implementation painted the child through
 * `*:data-[slot=bubble-content]:` selectors on the parent; a context is simpler and
 * lets BubbleContent be styled on its own terms.
 *
 * Legacy shadcn names still work and map onto the grid, because chat call sites pass
 * them: `default` is solid primary, `secondary` solid secondary, `muted` flat default,
 * `tinted` flat primary, `outline` bordered default, `destructive` flat danger. `ghost`
 * is kept as its own variant: it removes the surface and padding entirely, which is a
 * different thing from `light`, which keeps the padding and tints the text.
 *
 * Motion is CSS: the content eases its colours on `--motion-fast`, and an interactive
 * child (a button or link) presses to `--motion-press-scale`, as Button does.
 */

type BubbleTone = "default" | "primary" | "secondary" | "success" | "warning" | "danger"
type BubbleSurface =
  | "solid"
  | "flat"
  | "faded"
  | "bordered"
  | "light"
  | "shadow"
  | "ghost"

/** Legacy variant names, mapped onto the surface and tone grid. */
const legacyBubbleVariants = {
  default: { variant: "solid", tone: "primary" },
  secondary: { variant: "solid", tone: "secondary" },
  muted: { variant: "flat", tone: "default" },
  tinted: { variant: "flat", tone: "primary" },
  outline: { variant: "bordered", tone: "default" },
  ghost: { variant: "ghost", tone: "default" },
  destructive: { variant: "flat", tone: "danger" },
} as const satisfies Record<
  string,
  { variant: BubbleSurface; tone: BubbleTone }
>

type BubbleVariantName = BubbleSurface | keyof typeof legacyBubbleVariants

const BubbleContext = React.createContext<{
  variant: BubbleSurface
  tone: BubbleTone
}>({ variant: "solid", tone: "primary" })

const bubbleClass =
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full"

// Each tone has a surface fill, a tinted fill and a text colour. Text takes the
// `-text` tokens, so a tone that is only a fill never reaches the page as text.
const solidFill: Record<BubbleTone, string> = {
  default: "bg-default-300 text-default-foreground",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  // White on danger is 4.14:1, under AA, so a solid danger bubble takes
  // --danger-solid (6.06:1), as every solid danger surface with text does. The
  // fixed 600 step it used before was #f871a0 in dark mode, at 2.4:1.
  danger: "bg-danger-solid text-danger-foreground",
}

const flatFill: Record<BubbleTone, string> = {
  default: "bg-default-100 text-default-700 [&:is(button,a):hover]:bg-default-200",
  primary: "bg-primary-100 text-primary-700 [&:is(button,a):hover]:bg-primary-200",
  secondary: "bg-secondary-100 text-secondary-700 [&:is(button,a):hover]:bg-secondary-200",
  success: "bg-success-100 text-success-700 [&:is(button,a):hover]:bg-success-200",
  warning: "bg-warning-100 text-warning-700 [&:is(button,a):hover]:bg-warning-200",
  danger: "bg-danger-100 text-danger-700 [&:is(button,a):hover]:bg-danger-200",
}

const outlineText: Record<BubbleTone, string> = {
  default: "text-foreground",
  primary: "text-primary-text",
  secondary: "text-secondary-text",
  success: "text-success-text",
  warning: "text-warning-text",
  danger: "text-danger-text",
}

// Spelled out in full: Tailwind cannot see a class built from a template string.
const borderColour: Record<BubbleTone, string> = {
  default: "border-default-300",
  primary: "border-primary",
  secondary: "border-secondary",
  success: "border-success",
  warning: "border-warning",
  danger: "border-danger",
}

const bubbleContentVariants = cva(
  [
    "group/bubble-content w-fit max-w-full min-w-0 overflow-hidden rounded-lg border-2 border-transparent px-3 py-2 text-sm/relaxed wrap-break-word",
    "transition-[background-color,border-color,color,opacity,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "motion-reduce:transition-none",
    "group-data-[align=end]/bubble:self-end",
    "[&:is(button,a)]:text-left [&:is(button,a)]:outline-none",
    "[&:is(button,a):active]:scale-[var(--motion-press-scale)]",
    "[&:is(button,a):disabled]:pointer-events-none [&:is(button,a):disabled]:opacity-50",
    "motion-reduce:[&:is(button,a):active]:scale-100",
    "[&:is(button,a):focus-visible]:outline-ring [&:is(button,a):focus-visible]:outline-2 [&:is(button,a):focus-visible]:outline-offset-2",
  ],
  {
    variants: {
      variant: {
        solid: "",
        flat: "",
        faded: "",
        bordered: "",
        light: "",
        shadow: "",
        ghost: "rounded-none border-transparent bg-transparent p-0",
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
      ...(["default", "primary", "secondary", "success", "warning", "danger"] as const).flatMap(
        (tone): Array<{ variant: BubbleSurface; tone: BubbleTone; class: string }> => [
          { variant: "solid", tone, class: `${solidFill[tone]} [&:is(button,a):hover]:opacity-[var(--motion-hover-opacity)]` },
          { variant: "shadow", tone, class: `${solidFill[tone]} shadow-medium [&:is(button,a):hover]:opacity-[var(--motion-hover-opacity)]` },
          { variant: "flat", tone, class: flatFill[tone] },
          { variant: "faded", tone, class: `border-default-200 bg-default-100 ${outlineText[tone]} [&:is(button,a):hover]:bg-default-200` },
          { variant: "bordered", tone, class: `${outlineText[tone]} ${borderColour[tone]} [&:is(button,a):hover]:bg-default-100` },
          { variant: "light", tone, class: `bg-transparent ${outlineText[tone]} [&:is(button,a):hover]:bg-default-100` },
        ]
      ),
    ],
    defaultVariants: {
      variant: "solid",
      tone: "primary",
    },
  }
)

function resolveBubble(
  variant: BubbleVariantName,
  tone?: BubbleTone
): { variant: BubbleSurface; tone: BubbleTone } {
  if (variant in legacyBubbleVariants) {
    const legacy = legacyBubbleVariants[variant as keyof typeof legacyBubbleVariants]
    return { variant: legacy.variant, tone: tone ?? legacy.tone }
  }
  return { variant: variant as BubbleSurface, tone: tone ?? "primary" }
}

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

function Bubble({
  variant = "default",
  tone,
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: BubbleVariantName
  /** Which colour the surface takes. Defaults to primary, or the legacy variant's tone. */
  tone?: BubbleTone
  align?: "start" | "end"
}) {
  const resolved = resolveBubble(variant, tone)

  return (
    <BubbleContext.Provider value={resolved}>
      <div
        data-slot="bubble"
        data-variant={variant}
        data-tone={resolved.tone}
        data-align={align}
        className={cn(bubbleClass, className)}
        {...props}
      />
    </BubbleContext.Provider>
  )
}

function BubbleContent({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"
  const { variant, tone } = React.useContext(BubbleContext)

  return (
    <Comp
      data-slot="bubble-content"
      className={cn(bubbleContentVariants({ variant, tone }), className)}
      {...props}
    />
  )
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-content1 px-2 py-0.5 text-xs shadow-small ring-2 ring-card has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "left-3",
        end: "right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
