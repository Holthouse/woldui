/**
 * Toggle stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They enumerate the shapes and tones the cva axes
 * produce, the sizes, and the states that carry meaning: pressed and disabled. Every
 * icon-only toggle has an aria-label, so axe checks the accessible name too.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bold } from "lucide-react"
import { Toggle } from "./toggle"

const variants = ["light", "flat", "bordered", "solid"] as const
const tones = ["default", "primary", "secondary", "success", "warning", "danger"] as const
const sizes = ["sm", "default", "lg"] as const

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  args: {
    "aria-label": "Bold",
    children: <Bold aria-hidden />,
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Pressed: Story = {
  args: { defaultPressed: true, variant: "flat", tone: "primary" },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledPressed: Story = {
  name: "Disabled and pressed",
  args: { disabled: true, defaultPressed: true, variant: "flat", tone: "primary" },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-2">
          <Toggle aria-label={`${variant}, off`} variant={variant} tone="primary">
            <Bold aria-hidden />
          </Toggle>
          <Toggle aria-label={`${variant}, on`} variant={variant} tone="primary" defaultPressed>
            <Bold aria-hidden />
          </Toggle>
        </div>
      ))}
    </div>
  ),
}

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {tones.map((tone) => (
        <div key={tone} className="flex items-center gap-2">
          <Toggle aria-label={`${tone}, flat, on`} variant="flat" tone={tone} defaultPressed>
            <Bold aria-hidden />
          </Toggle>
          <Toggle aria-label={`${tone}, solid, on`} variant="solid" tone={tone} defaultPressed>
            <Bold aria-hidden />
          </Toggle>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      {sizes.map((size) => (
        <Toggle key={size} aria-label={`Size ${size}`} size={size} variant="bordered" tone="primary">
          <Bold aria-hidden />
        </Toggle>
      ))}
    </div>
  ),
}
