/**
 * Card stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They enumerate the shadows, radii and sizes the cva
 * axes produce, and the states that change the surface: hoverable, pressable, blurred and
 * disabled. The composed story is the one Calendar, Attachment and Questionnaire rely on.
 */

import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"
import { Button } from "./button"

const meta = {
  title: "Components/Card",
  component: Card,
  args: {
    children: "Card body",
    className: "w-80 p-3",
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Composed: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Wold</CardTitle>
        <CardDescription>A design system in HeroUI v2's look.</CardDescription>
        <CardAction>
          <Button variant="flat" tone="primary" size="sm">
            Open
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>The theme is written out in full, with no HeroUI import.</CardContent>
      <CardFooter>
        <Button variant="light" size="sm">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const Shadows: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6 p-6">
      {(["none", "sm", "md", "lg"] as const).map((shadow) => (
        <Card key={shadow} shadow={shadow} className="w-40 p-3">
          <span className="text-xs text-muted-foreground">shadow {shadow}</span>
        </Card>
      ))}
    </div>
  ),
}

export const Radii: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6 p-6">
      {(["none", "sm", "md", "lg"] as const).map((radius) => (
        <Card key={radius} radius={radius} className="w-40 p-3">
          <span className="text-xs text-muted-foreground">radius {radius}</span>
        </Card>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {(["default", "sm"] as const).map((size) => (
        <Card key={size} size={size} className="w-80">
          <CardContent>
            <span className="text-xs text-muted-foreground">size {size}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
}

export const Hoverable: Story = {
  args: { isHoverable: true, children: "Hover me" },
}

export const Pressable: Story = {
  render: () => (
    <Card asChild isPressable className="w-64 p-3">
      <button type="button" onClick={() => {}}>
        Press this card
      </button>
    </Card>
  ),
}

export const Blurred: Story = {
  render: () => (
    <div className="flex h-48 w-96 items-center justify-center rounded-lg bg-gradient-to-br from-primary-200 via-secondary-200 to-success-200 p-6">
      <Card isBlurred className="w-64 p-3">
        Blurred over the gradient
      </Card>
    </div>
  ),
}

export const Disabled: Story = {
  args: { isDisabled: true, children: "Disabled card" },
}

export const FullWidth: Story = {
  args: { fullWidth: true, className: "p-3", children: "Fills its container" },
  render: (args) => (
    <div className="w-96">
      <Card {...args} />
    </div>
  ),
}
