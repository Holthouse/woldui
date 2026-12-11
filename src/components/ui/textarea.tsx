import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2.8 Textarea. See docs/guidelines.md#theme.
 *
 * HeroUI's textarea is its input with `isMultiline`, so it takes the same four looks as
 * Input (`variant`) and the same text sizes. Its height is the content's, with a minimum
 * for the first rows, so `size` sets the minimum and the text size rather than a fixed
 * height. The looks are flat, faded, bordered and underlined; the underlined look keeps
 * square corners and 4px horizontal padding, as HeroUI does.
 *
 * Invalid (`aria-invalid`) follows Input: flat takes a danger-50 fill, the other looks a
 * danger border, and the border stays danger while focused.
 *
 * `field-sizing-content` lets the box grow with its text, which is HeroUI's autosize.
 * Placeholder text is default-600, as on Input and Select.
 *
 * This is a bare <textarea>. Labels and messages are the Field atom's job.
 */

const textareaVariants = cva(
  [
    "field-sizing-content w-full min-w-0 resize-none text-foreground outline-none",
    "transition-[background-color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "placeholder:text-default-600",
    "focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-50",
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
        sm: "min-h-14 rounded-sm px-2 py-1.5 text-sm",
        default: "min-h-16 rounded-md px-3 py-2 text-sm",
        lg: "min-h-20 rounded-lg px-3 py-2.5 text-base",
      },
    },
    defaultVariants: {
      variant: "flat",
      size: "default",
    },
    // Square corners and !px-1 (4px) for the underlined look, whatever its size. A
    // compound comes after the size in cva's output, so cn's merge lets it win.
    compoundVariants: [
      { variant: "underlined", class: "rounded-none px-1" },
    ],
  }
)

type TextareaVariant = NonNullable<VariantProps<typeof textareaVariants>["variant"]>
type TextareaSize = NonNullable<VariantProps<typeof textareaVariants>["size"]>

function Textarea({
  className,
  variant = "flat",
  size = "default",
  ...props
}: React.ComponentProps<"textarea"> & {
  variant?: TextareaVariant
  size?: TextareaSize
}) {
  return (
    <textarea
      data-slot="textarea"
      data-variant={variant}
      data-size={size}
      className={cn(textareaVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Textarea }
