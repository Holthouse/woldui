/**
 * RadioGroup stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They enumerate the tones and sizes the cva axes
 * produce, plus the states that carry meaning: selected, disabled and invalid. Every item
 * is labelled, so axe checks the accessible name too.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Label } from "./label"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const tones = ["default", "primary", "secondary", "success", "warning", "danger"] as const
const sizes = ["sm", "md", "lg"] as const

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  args: {
    "aria-label": "Email frequency",
    defaultValue: "weekly",
  },
  render: (args) => (
    <RadioGroup {...args}>
      {["daily", "weekly", "never"].map((value) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`freq-${value}`} />
          <Label htmlFor={`freq-${value}`} className="capitalize">
            {value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="weekly" aria-label="Email frequency">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="daily" id="dis-daily" disabled />
        <Label htmlFor="dis-daily">Daily</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="weekly" id="dis-weekly" disabled />
        <Label htmlFor="dis-weekly">Weekly</Label>
      </div>
    </RadioGroup>
  ),
}

export const Invalid: Story = {
  render: () => (
    <RadioGroup aria-label="Email frequency" aria-invalid>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="daily" id="inv-daily" aria-invalid />
        <Label htmlFor="inv-daily">Daily</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="weekly" id="inv-weekly" aria-invalid />
        <Label htmlFor="inv-weekly">Weekly</Label>
      </div>
    </RadioGroup>
  ),
}

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {tones.map((tone) => (
        <RadioGroup key={tone} defaultValue="on" aria-label={`${tone} tone`} tone={tone} className="flex w-fit flex-row gap-4">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="off" id={`tone-${tone}-off`} />
            <Label htmlFor={`tone-${tone}-off`} className="capitalize">
              {tone}
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="on" id={`tone-${tone}-on`} />
            <Label htmlFor={`tone-${tone}-on`}>On</Label>
          </div>
        </RadioGroup>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      {sizes.map((size) => (
        <RadioGroup key={size} defaultValue="on" aria-label={`Size ${size}`} size={size} className="flex w-fit flex-row gap-2">
          <RadioGroupItem value="on" id={`size-${size}`} />
          <Label htmlFor={`size-${size}`}>{size}</Label>
        </RadioGroup>
      ))}
    </div>
  ),
}
