import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { Separator } from "@woldui/react/components/ui/separator"

/*
 * RETHEMED to the HeroUI v2.8 ButtonGroup. See docs/guidelines.md#theme.
 *
 * HeroUI's group sets each child to `isInGroup`: square inner corners, the outer corners
 * left to the child's own radius, and an overlapped border between two bordered children.
 * Here the same happens with selectors on the group, so a child needs no prop from it.
 *
 * Logical sides (start, end), so the joins also hold under dir="rtl".
 *
 * Shared radius. The outer corners are each child's own radius, so a group of small
 * buttons keeps small corners at both ends. An earlier version forced `rounded-r-md!` on
 * the last child, which gave a small group a 12px right end and an 8px left end. The
 * "last child" test is now "has no later data-slot sibling", so a separator or a
 * trailing element does not change which end is the outside edge.
 *
 * No double borders. Every child after the first drops its leading border, so two
 * bordered buttons share one line, as HeroUI's overlapped border does.
 */

const buttonGroupVariants = cva(
  "group/button-group flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-e-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "[&>*:not(:first-child)]:rounded-s-none [&>*:not(:first-child)]:border-s-0 [&>*:has(~[data-slot])]:rounded-e-none",
        vertical:
          "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:has(~[data-slot])]:rounded-b-none",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

/*
 * The text segment takes the buttons' heights and corners through `size`, so it sits in a
 * group of small or large buttons without standing out. `default` is Button's default.
 */
const buttonGroupTextVariants = cva(
  "flex items-center gap-2 border-2 border-default-300 bg-default-100 px-3 font-medium",
  {
    variants: {
      size: {
        xs: "h-6 rounded-sm text-xs",
        sm: "h-8 rounded-sm text-xs",
        default: "h-10 rounded-md text-sm",
        lg: "h-12 rounded-lg text-base",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function ButtonGroupText({
  className,
  asChild = false,
  size = "default",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof buttonGroupTextVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      className={cn(
        /*
         * `border-2`, matching Button, not shadcn's 1px.
         *
         * A group collapses adjacent borders by zeroing one side, which only lines up if
         * every segment has the same border width. With a 1px text segment between 2px
         * buttons the outline stepped in and out and the group stopped reading as one
         * control. The fill is default-100 rather than muted for the same reason: it has
         * to sit level with a bordered button, not look like a different component.
         */
        buttonGroupTextVariants({ size }),
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
