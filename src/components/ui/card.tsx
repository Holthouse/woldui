import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Card (card.ts in @heroui/theme@2.4.26) is one surface with a shadow, a radius
 * and the content1 fill, and a row of slots that take the padding. The pieces that
 * change look here are the shadow, radius and state axes below, all on the root.
 *
 * Differences from HeroUI:
 *
 * - The spacing is `size`, not a fixed padding. HeroUI pads every slot by 12px. Here
 *   `default` keeps the 20px it has always had, because Calendar, Attachment and
 *   Questionnaire read this spacing through `data-slot` and their look depends on it.
 *   `sm` is the 12px that matches HeroUI's padding.
 * - `isPressable` only styles the card: a pointer cursor, a press scale and the Button
 *   focus ring. It does not make the card focusable or clickable. The interactive
 *   element has to come from `asChild`, so render the card as a `<button>` or `<a>`.
 *   HeroUI renders a pressable card as a button, which is why this is a prop of the
 *   element rather than of the div.
 * - A disabled card is `inert`: its contents leave the tab order and the accessibility
 *   tree, as a disabled control's would. The faded contents pass the axe story check
 *   only in that state.
 * - Every `data-slot` (card, card-header, card-title, card-description, card-action,
 *   card-content, card-footer) is kept. Calendar, Attachment and Questionnaire select on
 *   them, so renaming one would break those looks silently.
 */

const cardVariants = cva(
  [
    "group/card flex flex-col gap-(--card-spacing) overflow-hidden bg-content1 py-(--card-spacing) text-sm text-card-foreground",
    "transition-[box-shadow,background-color,transform] duration-[var(--motion-base)] motion-reduce:transition-none",
    "[--card-spacing:--spacing(5)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)]",
    "*:[img:first-child]:rounded-t-lg *:[img:last-child]:rounded-b-lg",
  ],
  {
    variants: {
      shadow: {
        none: "shadow-none",
        sm: "shadow-small",
        md: "shadow-medium",
        lg: "shadow-large",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
      },
      isHoverable: {
        true: "hover:bg-content2",
        false: "",
      },
      isPressable: {
        true: "cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[var(--motion-press-scale)] motion-reduce:active:scale-100",
        false: "",
      },
      isBlurred: {
        true: "bg-background/80 backdrop-blur-md backdrop-saturate-150 dark:bg-background/20",
        false: "",
      },
      isDisabled: {
        true: "pointer-events-none cursor-not-allowed opacity-50",
        false: "",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      shadow: "md",
      radius: "lg",
      isHoverable: false,
      isPressable: false,
      isBlurred: false,
      isDisabled: false,
      fullWidth: false,
    },
  }
)

function Card({
  className,
  asChild = false,
  size = "default",
  shadow,
  radius,
  isHoverable,
  isPressable,
  isBlurred,
  isDisabled,
  fullWidth,
  ...props
}: React.ComponentProps<"div"> &
  Omit<VariantProps<typeof cardVariants>, "isDisabled"> & {
    asChild?: boolean
    size?: "default" | "sm"
    isDisabled?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="card"
      data-size={size}
      inert={isDisabled || undefined}
      className={cn(
        cardVariants({
          shadow,
          radius,
          isHoverable,
          isPressable,
          isBlurred,
          isDisabled,
          fullWidth,
        }),
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-lg px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-heading text-sm font-medium", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-xs/relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-lg px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
