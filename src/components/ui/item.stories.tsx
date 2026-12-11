import type { Meta, StoryObj } from "@storybook/react-vite"
import { Inbox } from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "./item"
import { Button } from "./button"

const meta = {
  title: "Components/Item",
  component: Item,
  args: { variant: "default", size: "default" },
  render: (args) => (
    <Item {...args}>
      <ItemMedia variant="icon">
        <Inbox />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Inbox</ItemTitle>
        <ItemDescription>Twelve messages are waiting for a reply.</ItemDescription>
      </ItemContent>
    </Item>
  ),
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Item variant="default">
        <ItemContent>
          <ItemTitle>Default</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Outline</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Muted</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} variant="outline" size={size}>
          <ItemContent>
            <ItemTitle>Size {size}</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </div>
  ),
}

export const WithActions: Story = {
  render: () => (
    <ItemGroup>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Quarterly report</ItemTitle>
          <ItemDescription>Shared with the finance team.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="flat" tone="primary">
            Open
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  ),
}
