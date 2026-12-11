"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Menubar as MenubarPrimitive } from "radix-ui"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2 DropdownMenu look. See docs/guidelines.md#theme.
 *
 * HeroUI has no menubar of its own, so the bar is built from the same pieces as the
 * dropdown it opens: a content1 popover with the medium shadow, 32px rows with a tonal
 * fill, and the same `tone` and `variant="destructive"` items. The bar sits on a
 * default-100 well, and a trigger takes a tonal fill when its menu is open.
 */

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "flex h-10 items-center gap-1 rounded-lg bg-default-100 p-1",
        className
      )}
      {...props}
    />
  )
}

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "flex h-8 items-center rounded-sm px-3 text-sm font-medium text-foreground outline-none select-none transition-colors duration-[var(--motion-fast)] ease-[var(--motion-ease-out)] hover:bg-default-200 focus-visible:bg-default-200 aria-expanded:bg-default-200",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "z-50 flex flex-col gap-0.5 min-w-32 origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-lg bg-content1 p-1 text-foreground shadow-medium duration-[var(--motion-base)] ease-[var(--motion-ease-out)] data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 motion-reduce:animate-none",
          className
        )}
        {...props}
      />
    </MenubarPortal>
  )
}

/** The row recipe, shared with DropdownMenu. */
const menubarItemVariants = cva(
  [
    "group/menubar-item relative flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-foreground outline-none select-none",
    "transition-colors duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "data-inset:pl-8 data-disabled:pointer-events-none data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      tone: {
        default: "focus:bg-default-100 focus:text-foreground",
        primary: "focus:bg-primary-100 focus:text-primary-700",
        secondary: "focus:bg-secondary-100 focus:text-secondary-700",
        success: "focus:bg-success-100 focus:text-success-700",
        warning: "focus:bg-warning-100 focus:text-warning-700",
        // Danger uses the 700 step, as Button's flat variant does: it passes on the -100 fill in both themes.
        danger: "text-danger-700 focus:bg-danger-100 focus:text-danger-700",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

function MenubarItem({
  className,
  inset,
  variant = "default",
  tone,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> &
  VariantProps<typeof menubarItemVariants> & {
    inset?: boolean
    /** shadcn's name for `tone="danger"`. */
    variant?: "default" | "destructive"
  }) {
  const resolvedTone = tone ?? (variant === "destructive" ? "danger" : "default")
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      data-tone={resolvedTone}
      className={cn(menubarItemVariants({ tone: resolvedTone }), className)}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      data-inset={inset}
      className={cn(
        menubarItemVariants(),
        "py-1.5 pr-2 pl-8 data-inset:pl-8",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-4 text-primary-text" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      data-inset={inset}
      className={cn(
        menubarItemVariants(),
        "py-1.5 pr-2 pl-8 data-inset:pl-8",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-4 text-primary-text" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        "pl-1 pt-2 pb-1 text-xs font-normal text-muted-foreground data-inset:pl-8",
        className
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-divider", className)}
      {...props}
    />
  )
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        "ml-auto rounded-sm border border-default-300 px-1 py-0.5 text-xs tracking-wide text-muted-foreground group-focus/menubar-item:border-current group-focus/menubar-item:text-current",
        className
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        menubarItemVariants(),
        "data-open:bg-default-100",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      className={cn(
        "z-50 flex flex-col gap-0.5 min-w-32 origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-lg bg-content1 p-1 text-foreground shadow-medium duration-[var(--motion-base)] ease-[var(--motion-ease-out)] data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}
