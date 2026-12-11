"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Avatar as AvatarPrimitive } from "radix-ui"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's avatar is a sized, radiused box whose fallback is a tinted tile. Three axes
 * are added here, named as HeroUI names them:
 *
 * - `size`: HeroUI's sm / md / lg. The legacy names `sm`, `default` and `lg` are kept,
 *   and `default` is HeroUI's md (40px), so `sm` and `lg` change size. That is the
 *   density change Button made too.
 * - `radius`: HeroUI's none / sm / md / lg / full. Radius is inherited by the image and
 *   fallback, so the clip always matches the box.
 * - `tone`: the fallback's tint. It is a tone-100 surface with a tone-700 label, the same
 *   pairing as Button's `flat`, so the initials are legible in every colour. The tone
 *   reaches the fallback through context, so a fallback written inside `<Avatar tone>`
 *   needs no class of its own.
 *
 * `isBordered` draws HeroUI's two-pixel ring in the tone, separated from the content by
 * a background-coloured gap.
 *
 * Hover and focus motion is CSS, and AvatarGroup's overlap reveal is a transform on
 * `--motion-fast`. Reduced motion collapses it through the global rule.
 */

type AvatarTone = "default" | "primary" | "secondary" | "success" | "warning" | "danger"

const AvatarToneContext = React.createContext<AvatarTone>("default")

const avatarVariants = cva(
  "group/avatar relative flex shrink-0 items-center justify-center rounded-full select-none size-10 data-[size=lg]:size-14 data-[size=sm]:size-8 data-[size=lg]:text-sm data-[size=sm]:text-xs text-xs",
  {
    variants: {
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
      isBordered: {
        true: "ring-2 ring-offset-2 ring-offset-background",
        false: "",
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
      { isBordered: true, tone: "default", class: "ring-default" },
      { isBordered: true, tone: "primary", class: "ring-primary" },
      { isBordered: true, tone: "secondary", class: "ring-secondary" },
      { isBordered: true, tone: "success", class: "ring-success" },
      { isBordered: true, tone: "warning", class: "ring-warning" },
      { isBordered: true, tone: "danger", class: "ring-danger" },
    ],
    defaultVariants: {
      radius: "full",
      isBordered: false,
      tone: "default",
    },
  }
)

function Avatar({
  className,
  size = "default",
  radius = "full",
  tone = "default",
  isBordered = false,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants> & {
    size?: "default" | "sm" | "lg"
    tone?: AvatarTone
  }) {
  return (
    <AvatarToneContext.Provider value={tone ?? "default"}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-size={size}
        data-radius={radius}
        data-tone={tone}
        className={cn(
          avatarVariants({ radius, tone, isBordered }),
          className
        )}
        {...props}
      />
    </AvatarToneContext.Provider>
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full object-cover rounded-[inherit]",
        className
      )}
      {...props}
    />
  )
}

// Tonal fallback: a 100 surface with a 700 label. The 700 steps clear AA on their own
// 100 surface in both themes, which the 500 fills do not.
const fallbackTones: Record<AvatarTone, string> = {
  default: "bg-default-100 text-default-700",
  primary: "bg-primary-100 text-primary-700",
  secondary: "bg-secondary-100 text-secondary-700",
  success: "bg-success-100 text-success-700",
  warning: "bg-warning-100 text-warning-700",
  danger: "bg-danger-100 text-danger-700",
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const tone = React.useContext(AvatarToneContext)

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-[inherit] font-normal",
        fallbackTones[tone],
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex items-center *:data-[slot=avatar]:-ms-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:transition-transform *:data-[slot=avatar]:duration-[var(--motion-fast)] *:data-[slot=avatar]:ease-[var(--motion-ease-out)] *:data-[slot=avatar]:first:ms-0 *:data-[slot=avatar]:hover:-translate-x-3",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative -ms-2 flex size-10 shrink-0 items-center justify-center rounded-full bg-default-100 text-xs text-default-700 ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-14 group-has-data-[size=lg]/avatar-group:text-sm group-has-data-[size=sm]/avatar-group:size-8 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
