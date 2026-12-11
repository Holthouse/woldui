import type { Meta, StoryObj } from "@storybook/react-vite"
import { Separator } from "./separator"

const meta = {
  title: "Components/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <p className="text-sm">Above the rule</p>
      <Separator />
      <p className="text-sm">Below the rule</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-3 text-sm">
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  ),
}

/** Decorative by default, so it is hidden from assistive technology. */
export const Decorative: Story = {
  render: () => <Separator decorative />,
}

/** Not decorative, so it is exposed as a separator to assistive technology. */
export const Semantic: Story = {
  render: () => <Separator decorative={false} />,
}
