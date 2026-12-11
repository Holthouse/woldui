/**
 * Label stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. Label has two states that matter: its own, and the
 * one it inherits from a disabled control beside it. Both are shown here, each with a
 * labelled control, so axe checks the association.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"
import { Input } from "./input"
import { Label } from "./label"

const meta = {
  title: "Components/Label",
  component: Label,
  args: {
    children: "Team name",
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-team">Team name</Label>
      <Input id="label-team" placeholder="Platform" />
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-private" />
      <Label htmlFor="label-private">Make this team private</Label>
    </div>
  ),
}

export const DisabledControl: Story = {
  name: "Beside a disabled control",
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-beta" disabled />
      <Label htmlFor="label-beta">Join the beta</Label>
    </div>
  ),
}
