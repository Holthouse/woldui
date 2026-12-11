import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * The control takes the same shapes as Input (`variant`) and heights (`size`), so a native
 * select sits beside a text field as one. The operating system still draws the list; only
 * the closed control is styled here.
 */

const nativeSelectVariants = cva(
  [
    "h-10 w-full min-w-0 appearance-none border-2 text-sm text-foreground",
    "py-2 pr-9 pl-3 outline-none select-none",
    "transition-[background-color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease-out)]",
    "focus-visible:outline-none",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-danger aria-invalid:bg-danger-50",
  ],
  {
    variants: {
      variant: {
        flat: "border-transparent bg-default-100 hover:bg-default-200 focus-visible:border-primary focus-visible:bg-background",
        faded:
          "border-default-200 bg-default-100 hover:border-default-400 focus-visible:border-default-400",
        bordered:
          "border-default-200 bg-transparent hover:border-default-400 focus-visible:border-foreground",
        underlined:
          "rounded-none border-x-0 border-t-0 border-b-2 border-default-200 bg-transparent hover:border-default-400 focus-visible:border-primary",
      },
      size: {
        sm: "h-8 rounded-sm py-1 pr-8 pl-2 text-sm",
        default: "h-10 rounded-md",
        lg: "h-12 rounded-lg px-3 text-base",
      },
    },
    // HeroUI's underlined trigger uses px-1 (4px). The right side keeps room for the
    // chevron, which sits over the field rather than in a flex row.
    compoundVariants: [{ variant: "underlined", class: "pl-1 pr-8" }],
    defaultVariants: {
      variant: "flat",
      size: "default",
    },
  }
)

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> &
  VariantProps<typeof nativeSelectVariants>

function NativeSelect({
  className,
  variant = "flat",
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-variant={variant}
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-variant={variant}
        data-size={size}
        className={cn(nativeSelectVariants({ variant, size }), "w-full")}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-default-600 select-none group-data-[size=sm]/native-select:right-2 group-data-[size=sm]/native-select:size-3.5 group-has-[select[data-variant=underlined]]/native-select:right-1"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-content1 text-foreground", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-content1 text-muted-foreground", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
