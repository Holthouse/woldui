"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDownIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's Accordion has four shapes, set on the root and read by every item:
 *
 * - light: bare rows, with a divider between them. The default.
 * - shadow: the whole group is a raised card; rows divide inside it.
 * - bordered: the whole group is an outlined card; rows divide inside it.
 * - splitted: each row is its own raised card, with a gap between them.
 *
 * The indicator is a chevron that turns through 180 degrees as the row opens. It is one
 * icon rotated, not two icons swapped, so the motion is continuous.
 *
 * Items read the root's variant through context, because the splitted look is per-item
 * (each row is a card) while the others are per-group.
 */

const AccordionVariantContext = React.createContext<
  NonNullable<VariantProps<typeof accordionVariants>["variant"]>
>("light")

const accordionVariants = cva(
  "flex w-full flex-col",
  {
    variants: {
      variant: {
        light: "px-2",
        shadow: "rounded-md bg-content1 px-4 shadow-medium",
        bordered: "rounded-md border-2 border-divider px-4",
        splitted: "gap-2",
      },
    },
    defaultVariants: {
      variant: "light",
    },
  }
)

function Accordion({
  className,
  variant = "light",
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionVariants>) {
  return (
    <AccordionVariantContext.Provider value={variant ?? "light"}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-variant={variant}
        className={cn(accordionVariants({ variant }), className)}
        {...props}
      />
    </AccordionVariantContext.Provider>
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const variant = React.useContext(AccordionVariantContext)

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        variant === "splitted"
          ? "rounded-md bg-content1 px-4 shadow-medium"
          : "border-divider not-last:border-b",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-center justify-between gap-3 py-4 text-left text-base font-normal text-foreground outline-none select-none",
          "transition-opacity duration-[var(--motion-fast)] focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          aria-hidden="true"
          className="pointer-events-none size-4 shrink-0 text-default-400 transition-transform duration-[var(--motion-base)] ease-[var(--motion-ease-out)] group-aria-expanded/accordion-trigger:rotate-180 motion-reduce:transition-none"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm text-foreground data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "h-(--radix-accordion-content-height) pt-0 pb-4 [&_a]:text-primary-text [&_a]:underline [&_a]:underline-offset-4 [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
