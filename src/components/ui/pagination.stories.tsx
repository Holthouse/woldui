import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination"

const meta = {
  title: "Components/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

/** A list of pages with the given page marked current. */
function Pages({
  label = "pagination",
  current = 2,
  variant,
  tone,
  size,
}: {
  label?: string
  current?: number
  variant?: React.ComponentProps<typeof PaginationLink>["variant"]
  tone?: React.ComponentProps<typeof PaginationLink>["tone"]
  size?: React.ComponentProps<typeof PaginationLink>["size"]
}) {
  // Each nav gets its own label: axe's landmark-unique rule fails two identical ones.
  return (
    <Pagination aria-label={label}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" variant={variant} size={size} />
        </PaginationItem>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href="#"
              isActive={page === current}
              variant={variant}
              tone={tone}
              size={size}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" variant={variant} size={size} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export const Default: Story = {
  render: () => <Pages />,
}

/** A live example: the cursor slides between pages when one is clicked. */
export const Interactive: Story = {
  render: function Render() {
    const [page, setPage] = React.useState(1)
    return (
      <Pagination>
        <PaginationContent>
          {[1, 2, 3, 4].map((n) => (
            <PaginationItem key={n}>
              <PaginationLink
                href="#"
                isActive={n === page}
                onClick={(event) => {
                  event.preventDefault()
                  setPage(n)
                }}
              >
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
        </PaginationContent>
      </Pagination>
    )
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {(["flat", "light", "bordered", "faded"] as const).map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground">{variant}</span>
          <Pages label={`${variant} pagination`} variant={variant} />
        </div>
      ))}
    </div>
  ),
}

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["default", "primary", "secondary", "success", "warning", "danger"] as const).map(
        (tone) => (
          <div key={tone} className="flex items-center gap-4">
            <span className="w-20 text-xs text-muted-foreground">{tone}</span>
            <Pages label={`${tone} pagination`} tone={tone} />
          </div>
        )
      )}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground">{size}</span>
          <Pages label={`${size} pagination`} size={size} />
        </div>
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" aria-disabled="true" tabIndex={-1} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" aria-disabled="true" tabIndex={-1} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}
