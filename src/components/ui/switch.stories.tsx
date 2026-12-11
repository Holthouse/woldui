/**
 * Switch stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They enumerate the tones and sizes the cva axes
 * produce, plus the states that carry meaning: on, off, disabled and invalid. Every
 * switch is labelled, so axe checks the accessible name too.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "./switch"

const tones = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const
const sizes = ["sm", "default", "lg"] as const

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: {
    "aria-label": "Email notifications",
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const On: Story = {
  args: { defaultChecked: true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledOn: Story = {
  name: "Disabled and on",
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
          <Switch
            id={`tone-${tone}-off`}
            tone={tone}
            aria-label={`${tone}, off`}
          />
          <Switch
            id={`tone-${tone}-on`}
            tone={tone}
            defaultChecked
            aria-label={`${tone}, on`}
          />
          <span className="text-xs text-muted-foreground">{tone}</span>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Switch
            id={`size-${size}-off`}
            size={size}
            aria-label={`${size}, off`}
          />
          <Switch
            id={`size-${size}-on`}
            size={size}
            defaultChecked
            aria-label={`${size}, on`}
          />
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  ),
}

export const DisabledStates: Story = {
  name: "Disabled, all tones",
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {tones.map((tone) => (
        <Switch
          key={tone}
          tone={tone}
          disabled
          defaultChecked
          aria-label={`${tone}, disabled`}
        />
      ))}
    </div>
  ),
}

export const Rtl: Story = {
  name: "Right to left",
  render: () => (
    <div dir="rtl" className="flex flex-col gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Switch size={size} aria-label={`${size}, off, rtl`} />
          <Switch size={size} defaultChecked aria-label={`${size}, on, rtl`} />
        </div>
      ))}
    </div>
  ),
}
