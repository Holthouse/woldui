"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 tooltip. See docs/guidelines.md#theme.
 *
 * HeroUI draws its tooltip from the popover theme, so it has the same large radius and
 * medium shadow, and a size axis (sm, md, lg) and a tone axis. Two decisions differ from
 * a literal port:
 *
 * - `foreground` is the default tone. It is the inverted look this tooltip has always
 *   had, and `kbd` is styled for it (it checks for data-slot="tooltip-content"). `default`
 *   is HeroUI's surface tone, for a light tooltip.
 * - The coloured tones are tinted (-100 surface, -700 text), not solid. White on the solid
 *   tones fails AA at tooltip text size: primary measures about 4.0:1 and danger 4.14:1.
 *   The tinted pairing is the one `flat` uses on Button.
 *
 * The arrow is optional (`showArrow`), as in HeroUI, and it is filled with its tone so it
 * joins the body. Delay and animation timing are unchanged.
 */

type TooltipTone =
  | "foreground"
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"

type TooltipSize = "sm" | "md" | "lg"

const toneClasses: Record<TooltipTone, string> = {
  foreground: "bg-foreground text-background",
  default: "bg-content1 text-foreground shadow-medium",
  primary: "bg-primary-100 text-primary-700",
  secondary: "bg-secondary-100 text-secondary-700",
  success: "bg-success-100 text-success-700",
  warning: "bg-warning-100 text-warning-700",
  danger: "bg-danger-100 text-danger-700",
}

const arrowClasses: Record<TooltipTone, string> = {
  foreground: "fill-foreground",
  default: "fill-content1",
  primary: "fill-primary-100",
  secondary: "fill-secondary-100",
  success: "fill-success-100",
  warning: "fill-warning-100",
  danger: "fill-danger-100",
}

const sizeClasses: Record<TooltipSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3 py-1.5 text-sm",
  lg: "px-3.5 py-2 text-base",
}

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  tone = "foreground",
  size = "sm",
  showArrow = false,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & {
  /** HeroUI's colour axis. `foreground` is the default: the inverted look. */
  tone?: TooltipTone
  /** HeroUI's size axis. `sm` is the default, the size this tooltip has always been. */
  size?: TooltipSize
  /** HeroUI's optional arrow, off by default. */
  showArrow?: boolean
}) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-tone={tone}
        data-size={size}
        sideOffset={sideOffset}
        className={cn(
          "z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded-lg font-medium has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          toneClasses[tone],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
        {showArrow && (
          <TooltipPrimitive.Arrow
            data-slot="tooltip-arrow"
            className={cn(
              "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]",
              arrowClasses[tone]
            )}
          />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
export type { TooltipTone, TooltipSize }
