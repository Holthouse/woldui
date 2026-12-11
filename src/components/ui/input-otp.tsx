"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2.8 InputOTP. See docs/guidelines.md#theme.
 *
 * HeroUI draws each character as its own square segment, in one of four looks:
 *
 *   flat      a tinted fill, no border (the default)
 *   faded     a tinted fill with a hairline border
 *   bordered  a plain surface with a full border
 *   underlined a plain surface with only a bottom rule
 *
 * Each look takes a tone, and an active slot (the one being typed into) takes the tone's
 * stronger border or fill. Sizes are HeroUI's: sm 32px, md 40px, lg 48px.
 *
 * The variant, tone and size are set once on InputOTP and passed to the slots through a
 * context, so a slot needs no props of its own. That is the same arrangement HeroUI uses,
 * and it keeps the existing `<InputOTPSlot index={n} />` call sites unchanged.
 *
 * Tone text uses the `--*-text` steps, so a tinted slot's character meets AA. A tinted
 * slot keeps one fill whether it is active or not: HeroUI darkens the fill on the active
 * slot, and that drops the tone text under 4.5:1 (primary-200 gives 3.62:1, danger-200
 * 3.13:1). The active slot is marked by its ring instead. Danger uses danger-50, since
 * danger-100 under danger-text is 4.41:1. Invalid
 * (`aria-invalid` on InputOTP) follows Input: a danger-50 fill in flat, a danger border
 * in the other looks. The caret is the tone's solid step, since it is a graphic.
 *
 * Motion is CSS: the slot's colours ease over `--motion-fast`, and the caret blinks with
 * the existing `animate-caret-blink`, which stops under reduced motion.
 */

type OTPVariant = "flat" | "faded" | "bordered" | "underlined"
type OTPTone = "default" | "primary" | "secondary" | "success" | "warning" | "danger"
type OTPSize = "sm" | "md" | "lg"

type OTPStyle = {
  variant: OTPVariant
  tone: OTPTone
  size: OTPSize
  invalid: boolean
}

/* Omit that keeps each branch of a union, since OTPInput's props are a union. */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

const OTPStyleContext = React.createContext<OTPStyle>({
  variant: "flat",
  tone: "default",
  size: "md",
  invalid: false,
})

/* The shape and colour of an unselected slot, per look and tone. */
const surface: Record<OTPVariant, Record<OTPTone, string>> = {
  flat: {
    default: "bg-default-100 text-foreground",
    primary: "bg-primary-100 text-primary-text",
    secondary: "bg-secondary-100 text-secondary-text",
    success: "bg-success-100 text-success-text",
    warning: "bg-warning-100 text-warning-text",
    danger: "bg-danger-50 text-danger-text",
  },
  faded: {
    default: "border-default-200 bg-default-100 text-foreground data-[active=true]:border-default-400",
    primary: "border-primary-200 bg-primary-100 text-primary-text data-[active=true]:border-primary",
    secondary: "border-secondary-200 bg-secondary-100 text-secondary-text data-[active=true]:border-secondary",
    success: "border-success-200 bg-success-100 text-success-text data-[active=true]:border-success",
    warning: "border-warning-200 bg-warning-100 text-warning-text data-[active=true]:border-warning",
    danger: "border-danger-200 bg-danger-50 text-danger-text data-[active=true]:border-danger",
  },
  bordered: {
    default: "border-default-300 bg-background text-foreground data-[active=true]:border-foreground",
    primary: "border-primary-200 bg-background text-primary-text data-[active=true]:border-primary",
    secondary: "border-secondary-200 bg-background text-secondary-text data-[active=true]:border-secondary",
    success: "border-success-200 bg-background text-success-text data-[active=true]:border-success",
    warning: "border-warning-200 bg-background text-warning-text data-[active=true]:border-warning",
    danger: "border-danger-200 bg-background text-danger-text data-[active=true]:border-danger",
  },
  underlined: {
    default: "border-b-default-300 rounded-none bg-background text-foreground data-[active=true]:border-b-foreground",
    primary: "border-b-primary-200 rounded-none bg-background text-primary-text data-[active=true]:border-b-primary",
    secondary: "border-b-secondary-200 rounded-none bg-background text-secondary-text data-[active=true]:border-b-secondary",
    success: "border-b-success-200 rounded-none bg-background text-success-text data-[active=true]:border-b-success",
    warning: "border-b-warning-200 rounded-none bg-background text-warning-text data-[active=true]:border-b-warning",
    danger: "border-b-danger-200 rounded-none bg-background text-danger-text data-[active=true]:border-b-danger",
  },
}

/* Invalid overrides the surface. Flat keeps its fill; the others take a danger border. */
const invalidSurface: Record<OTPVariant, string> = {
  flat: "bg-danger-50 text-danger-text",
  faded: "border-danger bg-danger-50 text-danger-text data-[active=true]:border-danger",
  bordered: "border-danger text-danger-text data-[active=true]:border-danger",
  underlined: "border-b-danger rounded-none text-danger-text data-[active=true]:border-b-danger",
}

const caretTone: Record<OTPTone, string> = {
  default: "bg-foreground",
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success-700",
  warning: "bg-warning-700",
  danger: "bg-danger",
}

const sizeClass: Record<OTPSize, string> = {
  sm: "h-8 w-8 min-h-8 min-w-8 text-xs",
  md: "h-10 w-10 min-h-10 min-w-10 text-sm",
  lg: "h-12 w-12 min-h-12 min-w-12 text-base",
}

/* The slot's shape, as HeroUI's: a rounded square, medium radius, a border that is always there. */
const segmentBase =
  "relative flex items-center justify-center border-2 border-transparent font-semibold outline-none " +
  "transition-[background-color,border-color,color] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)] " +
  "motion-reduce:transition-none " +
  "rounded-md " +
  "data-[active=true]:z-10 data-[active=true]:ring-2 data-[active=true]:ring-ring/30 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

function InputOTP({
  className,
  containerClassName,
  variant = "flat",
  tone = "default",
  size = "md",
  ...props
}: DistributiveOmit<React.ComponentProps<typeof OTPInput>, "size"> & {
  containerClassName?: string
  variant?: OTPVariant
  tone?: OTPTone
  size?: OTPSize
}) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  const style = React.useMemo(
    () => ({ variant, tone, size, invalid }),
    [variant, tone, size, invalid]
  )

  return (
    <OTPStyleContext.Provider value={style}>
      <OTPInput
        data-slot="input-otp"
        data-variant={variant}
        data-tone={tone}
        data-size={size}
        containerClassName={cn(
          "cn-input-otp flex items-center has-disabled:opacity-50",
          containerClassName
        )}
        spellCheck={false}
        className={cn("disabled:cursor-not-allowed", className)}
        {...props}
      />
    </OTPStyleContext.Provider>
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { variant, tone, size, invalid } = React.useContext(OTPStyleContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        segmentBase,
        sizeClass[size],
        invalid ? invalidSurface[variant] : surface[variant][tone],
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "h-1/2 w-px animate-caret-blink duration-[250ms] ease-[cubic-bezier(0.36,0.66,0.4,1)] motion-reduce:animate-none",
              invalid ? "bg-danger" : caretTone[tone]
            )}
          />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center text-default-400 [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
