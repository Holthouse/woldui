/**
 * ToggleGroup stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They cover the single and multiple selection modes,
 * the attached (spacing 0) look, and the shapes and tones that reach the items through
 * the group's context. Every item is labelled, so axe checks the accessible names.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"

const tones = ["default", "primary", "secondary", "success", "warning", "danger"] as const

const meta = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
  args: {
    type: "single",
    defaultValue: "month",
    "aria-label": "Period",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
      <ToggleGroupItem value="year">Year</ToggleGroupItem>
    </ToggleGroup>
  ),
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["bold"], "aria-label": "Text formatting" },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Attached: Story = {
  args: {
    defaultValue: "left",
    variant: "bordered",
    tone: "primary",
    spacing: 0,
    "aria-label": "Text alignment",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRight aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {tones.map((tone) => (
        <ToggleGroup
          key={tone}
          type="single"
          defaultValue="month"
          variant="flat"
          tone={tone}
          aria-label={`${tone} tone`}
        >
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
          <ToggleGroupItem value="year">Year</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
}
