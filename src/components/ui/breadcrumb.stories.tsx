import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb"

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

type Shape = React.ComponentProps<typeof BreadcrumbList>["variant"]
type Size = React.ComponentProps<typeof BreadcrumbList>["size"]

/** A three-level trail with the last item as the current page. */
function Trail({
  label = "breadcrumb",
  variant,
  size,
}: {
  label?: string
  variant?: Shape
  size?: Size
}) {
  return (
    <Breadcrumb aria-label={label}>
      <BreadcrumbList variant={variant} size={size}>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export const Default: Story = {
  render: () => <Trail />,
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {(["light", "solid", "bordered"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">{variant}</span>
          <Trail label={`${variant} breadcrumb`} variant={variant} />
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">{size}</span>
          <Trail label={`${size} breadcrumb`} variant="solid" size={size} />
        </div>
      ))}
    </div>
  ),
}

/** A long trail that collapses its middle into an ellipsis. */
export const Collapsed: Story = {
  render: () => (
    <Breadcrumb aria-label="collapsed breadcrumb">
      <BreadcrumbList variant="bordered">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}

export const CustomSeparator: Story = {
  render: () => (
    <Breadcrumb aria-label="custom separator breadcrumb">
      <BreadcrumbList variant="solid">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}
