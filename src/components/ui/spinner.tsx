import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2.8 spinner. See docs/guidelines.md#theme.
 *
 * HeroUI draws its default spinner as two quarter-rings on the bottom edge of a circle,
 * one solid and one dotted, turning at the same speed on different curves so they
 * drift apart and back together. This draws the same thing as SVG rather than with
 * bordered <i> elements, for two reasons:
 *
 * 1. It stays an <svg>. Button and Attachment size their icons with `[&_svg]` and
 *    `[data-slot=spinner]` selectors, and every existing call site passes svg props.
 * 2. Strokes take `currentColor`, so the `current` tone follows the surrounding text,
 *    which is what a spinner inside a solid button needs.
 *
 * Sizes are HeroUI's (sm 20px, md 32px, lg 40px). The unsized `default` stays 16px, as
 * before, so a spinner dropped into a button or a line of text still fits there; HeroUI's
 * own default is md.
 *
 * Tones use the `--*-text` steps rather than the fill steps. A spinner is a thin stroke
 * that has to be seen against the page (WCAG 1.4.11 asks 3:1), and the warning fill
 * (#f5a524) measures 2.04:1 on white. The coloured text steps measure 5.20:1 to 9.50:1,
 * and the neutral `default` step 4.83:1.
 *
 * Motion is CSS: Tailwind's `animate-spin` and `animate-pulse`. The stagger between
 * dots is a motion token. Under reduced motion the rings and dots stop where they are,
 * and `role="status"` with its label still says that something is loading.
 */

const spinnerVariants = cva("shrink-0", {
  variants: {
    size: {
      default: "size-4",
      sm: "size-5",
      md: "size-8",
      lg: "size-10",
    },
    tone: {
      current: "",
      default: "text-default-500",
      primary: "text-primary-text",
      secondary: "text-secondary-text",
      success: "text-success-text",
      warning: "text-warning-text",
      danger: "text-danger-text",
    },
  },
  defaultVariants: {
    size: "default",
    tone: "current",
  },
})

type SpinnerVariant = "default" | "simple" | "dots"

/* HeroUI thins the ring as the spinner grows: 2px at 20px, 3px at 32px and 40px. */
const STROKE: Record<NonNullable<VariantProps<typeof spinnerVariants>["size"]>, number> = {
  default: 2.5,
  sm: 2.4,
  md: 2.25,
  lg: 1.8,
}

/* Turns about the centre of the 24-unit viewBox, not the group's own bounding box. */
const TURN = "origin-center [transform-box:view-box] motion-reduce:animate-none"

/** The bottom quarter of a ring of radius r: from 4:30 round to 7:30, like a bottom border. */
function bottomArc(r: number) {
  const d = r * Math.SQRT1_2
  return `M ${12 + d} ${12 + d} A ${r} ${r} 0 0 1 ${12 - d} ${12 + d}`
}

function Spinner({
  className,
  size = "default",
  tone = "current",
  variant = "default",
  ...props
}: React.ComponentProps<"svg"> &
  VariantProps<typeof spinnerVariants> & {
    /** HeroUI's spinner styles: two drifting quarter-rings, a ring with a track, or three dots. */
    variant?: SpinnerVariant
  }) {
  const stroke = STROKE[size ?? "default"]
  const r = 12 - stroke / 2

  return (
    <svg
      data-slot="spinner"
      data-variant={variant}
      data-size={size}
      data-tone={tone}
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      className={cn(spinnerVariants({ size, tone }), className)}
      {...props}
    >
      {variant === "default" && (
        <>
          <g className={cn(TURN, "animate-spin [animation-timing-function:var(--motion-ease-in-out)]")}>
            <path d={bottomArc(r)} />
          </g>
          <g className={cn(TURN, "animate-spin opacity-75")}>
            <path d={bottomArc(r)} strokeDasharray={`0 ${stroke * 1.75}`} />
          </g>
        </>
      )}

      {variant === "simple" && (
        <>
          <circle cx="12" cy="12" r={r} className="opacity-25" />
          <g className={cn(TURN, "animate-spin")}>
            <path d={`M 12 ${12 - r} A ${r} ${r} 0 0 1 ${12 + r} 12`} className="opacity-75" />
          </g>
        </>
      )}

      {variant === "dots" && (
        <g stroke="none" fill="currentColor">
          <circle cx="4" cy="12" r="2.5" className="animate-pulse motion-reduce:animate-none" />
          <circle cx="12" cy="12" r="2.5" className="animate-pulse [animation-delay:var(--motion-slow)] motion-reduce:animate-none" />
          <circle cx="20" cy="12" r="2.5" className="animate-pulse [animation-delay:calc(var(--motion-slow)*2)] motion-reduce:animate-none" />
        </g>
      )}
    </svg>
  )
}

export { Spinner, spinnerVariants }
