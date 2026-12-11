import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./avatar"

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { size: "default", radius: "full", tone: "default", isBordered: false },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>AK</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

// A stand-in photo, inlined so the story works offline.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#9353d3"/><stop offset="1" stop-color="#006fee"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/></svg>'
)}`

const tones = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const

export const Default: Story = {}

export const WithImage: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src={photo} alt="Maya Lindqvist" />
      <AvatarFallback>ML</AvatarFallback>
    </Avatar>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

export const Radius: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(["none", "sm", "md", "lg", "full"] as const).map((radius) => (
        <Avatar key={radius} radius={radius} size="lg">
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

export const Tones: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {tones.map((tone) => (
        <Avatar key={tone} tone={tone} size="lg">
          <AvatarFallback>{tone.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

export const Bordered: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      {tones.map((tone) => (
        <Avatar key={tone} tone={tone} isBordered>
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

export const WithBadge: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>AK</AvatarFallback>
      <AvatarBadge className="bg-success">
        <span className="sr-only">Online</span>
      </AvatarBadge>
    </Avatar>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup role="group" aria-label="Project members: 3 shown, 4 more">
      {tones.slice(1, 4).map((tone) => (
        <Avatar key={tone} tone={tone} size="lg">
          <AvatarFallback>{tone.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
}
