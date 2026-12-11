import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "./badge"

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Badge" },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

const shapes = [
  "solid",
  "bordered",
  "light",
  "flat",
  "faded",
  "shadow",
  "dot",
] as const
const tones = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const

export const Default: Story = {}

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {shapes.map((shape) => (
        <div key={shape} className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-xs text-muted-foreground">{shape}</span>
          {tones.map((tone) => (
            <Badge key={tone} variant={shape} tone={tone}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-2">
          <span className="w-16 text-xs text-muted-foreground">{size}</span>
          <Badge variant="flat" tone="primary" size={size}>
            Badge
          </Badge>
          <Badge variant="solid" tone="primary" size={size}>
            Badge
          </Badge>
        </div>
      ))}
    </div>
  ),
}

export const Radius: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      {(["none", "sm", "md", "lg", "full"] as const).map((radius) => (
        <Badge key={radius} variant="solid" tone="primary" radius={radius}>
          {radius}
        </Badge>
      ))}
    </div>
  ),
}

export const Legacy: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>default</Badge>
      <Badge variant="primary">primary</Badge>
      <Badge variant="success">success</Badge>
      <Badge variant="warning">warning</Badge>
      <Badge variant="secondary">secondary</Badge>
      <Badge variant="destructive">destructive</Badge>
      <Badge variant="outline">outline</Badge>
      <Badge variant="ghost">ghost</Badge>
      <Badge variant="link">link</Badge>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge aria-disabled="true" variant="solid" tone="primary">
        Disabled
      </Badge>
      <Badge aria-disabled="true" variant="flat" tone="danger">
        Disabled
      </Badge>
    </div>
  ),
}

export const Invalid: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge aria-invalid="true" variant="bordered" tone="danger">
        Invalid
      </Badge>
    </div>
  ),
}
