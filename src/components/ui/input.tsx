import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2.8 Input. See docs/guidelines.md#theme.
 *
 * HeroUI draws a field in one of four looks, and so does this:
 *
 *   flat       a tinted fill, no border (the default)
 *   faded      a tinted fill with a hairline border
 *   bordered   a plain surface with a full border
 *   underlined a plain surface with only a bottom rule
 *
 * The looks and heights are the ones Select's trigger uses, so a field sits beside a
 * select without looking like a different control. `size` keeps HeroUI's three heights:
 * sm 32px, default 40px, lg 48px.
 *
 * Invalid (`aria-invalid`) follows HeroUI: flat keeps its tint and takes a danger-50 fill,
 * the other looks take a danger border. The focus border stays danger while invalid, so
 * the error is not lost as soon as the field is typed into.
 *
 * Placeholder text is default-600. default-500 measures 4.4:1 on the default-100 fill,
 * under AA; default-600 measures 6.6:1 and matches Select's placeholder.
 *
 * This is a bare <input>. Labels and messages are the Field atom's job, not this component's.
 */

const inputVariants = cva(
  [
    "w-full min-w-0 text-foreground outline-none",
    "transition-[background-color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    "placeholder:text-default-600",
    "focus-visible:outline-none",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        flat: "border-2 border-transparent bg-default-100 hover:bg-default-200 focus-visible:border-primary focus-visible:bg-background aria-invalid:border-danger aria-invalid:bg-danger-50 aria-invalid:focus-visible:border-danger",
        faded:
          "border-2 border-default-200 bg-default-100 hover:border-default-400 focus-visible:border-default-400 aria-invalid:border-danger aria-invalid:focus-visible:border-danger",
        bordered:
          "border-2 border-default-200 bg-transparent hover:border-default-400 focus-visible:border-foreground aria-invalid:border-danger aria-invalid:focus-visible:border-danger",
        underlined:
          "border-x-0 border-t-0 border-b-2 border-default-200 bg-transparent hover:border-default-400 focus-visible:border-primary aria-invalid:border-danger aria-invalid:focus-visible:border-danger",
      },
      size: {
        sm: "h-8 rounded-sm px-2 text-sm",
        default: "h-10 rounded-md px-3 text-sm",
        lg: "h-12 rounded-lg px-3 text-base",
      },
    },
    defaultVariants: {
      variant: "flat",
      size: "default",
    },
    // HeroUI's underlined field has square corners and !px-1 (4px) whatever its size. It is
    // a compound rather than a size, so cn's merge lets it win over the size's radius and
    // horizontal padding.
    compoundVariants: [
      { variant: "underlined", class: "rounded-none px-1" },
    ],
  }
)

type InputVariant = NonNullable<VariantProps<typeof inputVariants>["variant"]>
type InputSize = NonNullable<VariantProps<typeof inputVariants>["size"]>

/*
 * `size` is HeroUI's height name, or the native number (the <input> `size` attribute,
 * in characters) for code that still passes it. InputGroupInput spreads the native props,
 * so it passes a number through, and that must keep compiling and keep working.
 */
function Input({
  className,
  type,
  variant = "flat",
  size,
  ...props
}: Omit<React.ComponentProps<"input">, "size"> & {
  variant?: InputVariant
  size?: InputSize | number
}) {
  const sizeName: InputSize = typeof size === "string" ? size : "default"
  return (
    <input
      type={type}
      size={typeof size === "number" ? size : undefined}
      data-slot="input"
      data-variant={variant}
      data-size={sizeName}
      className={cn(inputVariants({ variant, size: sizeName }), className)}
      {...props}
    />
  )
}

export { Input }
