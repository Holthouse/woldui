/**
 * Checkbox stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They enumerate the tones and sizes the cva axes
 * produce, plus the states that carry meaning: checked, indeterminate, disabled and
 * invalid. Every box is labelled, so axe checks the accessible name too.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"
import { Label } from "./label"

const tones = ["default", "primary", "secondary", "success", "warning", "danger"] as const
const sizes = ["sm", "md", "lg"] as const

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: {
    "aria-label": "Accept the terms",
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Indeterminate: Story = {
  args: { checked: "indeterminate" },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledChecked: Story = {
  name: "Disabled and checked",
  args: { disabled: true, defaultChecked: true },
}

export const Invalid: Story = {
  args: { "aria-invalid": true },
}

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {tones.map((tone) => (
        <div key={tone} className="flex items-center gap-3">
          <Checkbox id={`tone-${tone}-off`} tone={tone} aria-label={`${tone}, unchecked`} />
          <Checkbox
            id={`tone-${tone}-on`}
            tone={tone}
            defaultChecked
            aria-label={`${tone}, checked`}
          />
          <Label htmlFor={`tone-${tone}-on`} className="capitalize">
            {tone}
          </Label>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          <Checkbox id={`size-${size}`} size={size} defaultChecked aria-label={`Size ${size}`} />
          <Label htmlFor={`size-${size}`}>{size}</Label>
        </div>
      ))}
    </div>
  ),
}
