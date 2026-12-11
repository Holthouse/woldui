import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Breadcrumbs sit in one of three shapes. `light` is bare text. `solid` is a
 * tonal pill and `bordered` is an outlined pill; both pad the whole list, not each
 * link, so the trail reads as one object. `size` sets the type size and, for the two
 * boxed shapes, the padding.
 *
 * Link colour is `text-default-600` rather than HeroUI's `foreground/50`. A 50% alpha
 * on white measures about 3.5:1, under the 4.5:1 that AA requires for text, while
 * default-600 measures about 7.8:1 on white. The current page is `foreground`, so it is
 * the strongest thing on the line, as in HeroUI.
 *
 * Separators and the ellipsis are decorative and carry `aria-hidden`, so their lower
 * contrast is not a text-contrast failure.
 */

const breadcrumbListVariants = cva(
  [
    "flex flex-wrap items-center gap-1.5 wrap-break-word text-default-600 list-none",
  ],
  {
    variants: {
      variant: {
        light: "",
        solid: "w-fit rounded-sm bg-default-100",
        bordered: "w-fit rounded-sm border-2 border-default-200 shadow-small bg-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    compoundVariants: [
      { variant: ["solid", "bordered"], size: "sm", class: "px-2 py-1" },
      { variant: ["solid", "bordered"], size: "md", class: "px-2.5 py-1.5" },
      { variant: ["solid", "bordered"], size: "lg", class: "px-3 py-2" },
    ],
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  }
)

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  )
}

function BreadcrumbList({
  className,
  variant = "light",
  size = "md",
  ...props
}: React.ComponentProps<"ol"> & VariantProps<typeof breadcrumbListVariants>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      data-variant={variant}
      data-size={size}
      className={cn(breadcrumbListVariants({ variant, size }), className)}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "inline-flex items-center gap-1 rounded-sm whitespace-nowrap",
        "text-default-600 no-underline transition-colors duration-[var(--motion-fast)] hover:text-foreground hover:underline underline-offset-4",
        "outline-none focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("inline-flex items-center gap-1 whitespace-nowrap font-normal text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "inline-flex items-center px-1 text-default-400 [&>svg]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? (
        <ChevronRightIcon />
      )}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-4 items-center justify-center text-default-400 [&>svg]:size-3.5",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
