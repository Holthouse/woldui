"use client"

import * as React from "react"
import { cn } from "cn"
import { HoverCard as HoverCardPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 popover surface. See docs/guidelines.md#theme.
 *
 * A hover card is a popover that opens on hover, so it takes the popover's look:
 * content1 at the large radius with a medium shadow, no ring, and the optional arrow
 * (`showArrow`). Opening delays and animation timing are unchanged.
 */

function HoverCard({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

function HoverCardContent({
  className,
  align = "center",
  sideOffset = 4,
  showArrow = false,
  children,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content> & {
  /** HeroUI's optional arrow, pointing back at the trigger. */
  showArrow?: boolean
}) {
  return (
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 origin-(--radix-hover-card-content-transform-origin) rounded-lg bg-content1 p-2.5 text-sm text-foreground shadow-medium outline-hidden duration-[250ms] ease-[cubic-bezier(0.36,0.66,0.4,1)] data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showArrow && (
          <HoverCardPrimitive.Arrow
            data-slot="hover-card-arrow"
            width={12}
            height={6}
            className="fill-content1 drop-shadow-sm"
          />
        )}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
