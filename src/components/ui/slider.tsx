"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2.8 slider. See docs/guidelines.md#theme.
 *
 * HeroUI's slider is a tinted track, a filled range in the tone colour, and a thumb that
 * is a tone-coloured ring with a white centre and a soft shadow. Its three sizes are
 * thickness-driven: sm (4px track, 20px thumb), md (12px track, 24px thumb), lg (28px
 * track, 28px thumb). The track is `default-300` at half opacity, rounded-full, as on
 * Progress.
 *
 * The thumb's white centre is an `::after` pseudo-element carrying `shadow-small`, which
 * is what gives HeroUI's thumb its depth. The inset is the gap between the two sizes.
 *
 * Tones are the same steps Progress uses for its fill, so the two read as one system. The
 * thumb is a graphic a user has to find and move, so it must clear 3:1 against the
 * track, the same as the fill. HeroUI's warning-500 fails that on light, so warning uses
 * warning-700, and the others follow Progress's measurements.
 *
 * Motion is CSS. The thumb's shadow eases over `--motion-fast`. Under reduced motion it
 * is instant. The focus ring is the same whatever the motion setting.
 */

const trackVariants = cva(
  "relative grow overflow-hidden rounded-full bg-default-300/50 data-horizontal:w-full data-vertical:h-full",
  {
    variants: {
      size: {
        sm: "data-horizontal:h-1 data-vertical:w-1",
        md: "data-horizontal:h-3 data-vertical:w-3",
        lg: "data-horizontal:h-7 data-vertical:w-7",
      },
    },
    defaultVariants: { size: "md" },
  }
)

const thumbVariants = cva(
  [
    "relative block shrink-0 rounded-full select-none",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "transition-[box-shadow,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "motion-reduce:transition-none",
    "after:absolute after:rounded-full after:bg-background after:shadow-small after:content-['']",
  ],
  {
    variants: {
      size: {
        sm: "size-5 after:inset-0.5",
        md: "size-6 after:inset-0.5",
        lg: "size-7 after:inset-1",
      },
      tone: {
        default: "bg-default-500",
        primary: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-success-700",
        warning: "bg-warning-700",
        danger: "bg-danger",
      },
    },
    defaultVariants: { size: "md", tone: "primary" },
  }
)

const rangeVariants = cva(
  "absolute rounded-full select-none data-horizontal:h-full data-vertical:w-full",
  {
    variants: {
      tone: {
        default: "bg-default-500",
        primary: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-success-700",
        warning: "bg-warning-700",
        danger: "bg-danger",
      },
    },
    defaultVariants: { tone: "primary" },
  }
)

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  size = "md",
  tone = "primary",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> &
  VariantProps<typeof trackVariants> &
  VariantProps<typeof thumbVariants>) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      data-size={size}
      data-tone={tone}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={trackVariants({ size })}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={rangeVariants({ tone })}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => {
        /*
         * The thumb is what a screen reader lands on, so it carries the name. Radix would
         * put aria-label on the root, which has no role of its own. A range's two thumbs
         * are told apart by a suffix, the same convention Radix uses for the pair.
         */
        const pair = _values.length > 1
        const suffix = index === 0 ? "minimum" : "maximum"
        return (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            aria-label={
              ariaLabel && pair ? `${ariaLabel}, ${suffix}` : ariaLabel
            }
            aria-labelledby={ariaLabelledBy}
            className={thumbVariants({ size, tone })}
          />
        )
      })}
    </SliderPrimitive.Root>
  )
}

export { Slider, trackVariants, thumbVariants }
