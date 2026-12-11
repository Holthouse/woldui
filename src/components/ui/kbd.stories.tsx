import type { Meta, StoryObj } from "@storybook/react-vite"
import { Kbd, KbdGroup } from "./kbd"

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "K" },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Combinations: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd aria-label="Enter">↵</Kbd>
      </KbdGroup>
    </div>
  ),
}

export const InSentence: Story = {
  render: () => (
    <p className="text-sm">
      Press <Kbd>Esc</Kbd> to close the dialog, or <Kbd>Tab</Kbd> to move on.
    </p>
  ),
}
