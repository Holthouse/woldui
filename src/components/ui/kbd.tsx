import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's key cap is a small, shadowed default-100 chip with 14px text, an 8px radius
 * and 2px between keys. It has no fixed height: 14px text on its 20px line plus py-0.5
 * padding is what makes it 24px. The text is default-600 on default-100, not muted-foreground, which
 * keeps it above AA on the tint.
 *
 * Inside a tooltip the key cap inverts, so it reads on the tooltip's dark surface. That
 * part is shadcn's and is kept.
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex w-fit items-center justify-center gap-0.5 rounded-sm bg-default-100 px-1.5 py-0.5 font-sans text-sm font-normal text-default-600 shadow-small select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
