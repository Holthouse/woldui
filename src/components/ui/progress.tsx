"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Progress as ProgressPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2.8 progress bar. See docs/guidelines.md#theme.
 *
 * HeroUI's track is a tinted pill (`default-300` at half opacity) with a fill in the tone
 * colour, at three thicknesses: sm 4px, md 12px, lg 20px. The fill is the tone's solid
 * step, not its text step, because it is a graphic and not text. The default tone is the
 * neutral `default-400`, which HeroUI uses for a bar that is not yet coloured.
 *
 * The fill eases to its new width over `--motion-slow`. Under reduced motion it jumps.
 *
 * Indeterminate (`value` left out or null) is the one place this differs from HeroUI.
 * HeroUI slides a half-width bar across the track with `animate-indeterminate-bar`, a
 * keyframe in its own stylesheet. This library's guidelines do not let a component add
 * its own keyframes, and globals.css has none for it, so the bar pulses full width with
 * tw-animate-css's `animate-pulse` instead. Under reduced motion it holds still.
 */

const progressVariants = cva(
  "relative flex w-full items-center overflow-hidden rounded-full bg-default-300/50",
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-3",
        lg: "h-5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const indicatorVariants = cva("", {
  variants: {
    tone: {
      default: "bg-default-400",
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      warning: "bg-warning",
      danger: "bg-danger",
    },
  },
  defaultVariants: {
    tone: "primary",
  },
})

function Progress({
  className,
  value,
  size = "md",
  tone = "primary",
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants> &
  VariantProps<typeof indicatorVariants>) {
  const indeterminate = value == null

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-size={size}
      data-tone={tone}
      value={value}
      className={cn(progressVariants({ size }), className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          indicatorVariants({ tone }),
          indeterminate
            ? "absolute inset-y-0 left-0 w-full animate-pulse motion-reduce:animate-none"
            : "size-full flex-1 transition-transform duration-[var(--motion-slow)] ease-[var(--motion-ease-out)] motion-reduce:transition-none"
        )}
        style={
          indeterminate
            ? undefined
            : { transform: `translateX(-${100 - (value ?? 0)}%)` }
        }
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress, progressVariants }
