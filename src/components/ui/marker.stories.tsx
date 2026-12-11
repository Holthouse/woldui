import type { Meta, StoryObj } from "@storybook/react-vite"
import { Pin } from "lucide-react"
import { Marker, MarkerContent, MarkerIcon } from "./marker"

const meta = {
  title: "Components/UI/Marker",
  component: Marker,
} satisfies Meta<typeof Marker>

export default meta
type Story = StoryObj<typeof meta>

const tones = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const

export const Default: Story = {
  render: () => (
    <Marker>
      <MarkerIcon>
        <Pin />
      </MarkerIcon>
      <MarkerContent>Pinned by Jonas</MarkerContent>
    </Marker>
  ),
}

export const Tones: Story = {
  name: "Every tone",
  render: () => (
    <div className="flex flex-wrap gap-2">
      {tones.map((tone) => (
        <Marker key={tone} tone={tone}>
          <MarkerContent className="capitalize">{tone}</MarkerContent>
        </Marker>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Marker size="sm" tone="primary">
        <MarkerContent>Small</MarkerContent>
      </Marker>
      <Marker size="md" tone="primary">
        <MarkerContent>Medium</MarkerContent>
      </Marker>
    </div>
  ),
}

export const WithLink: Story = {
  name: "Link inside a chip",
  render: () => (
    <Marker tone="primary">
      <MarkerContent>
        Maya added you to <a href="#marker">Website redesign</a>
      </MarkerContent>
    </Marker>
  ),
}

export const Separator: Story = {
  render: () => (
    <Marker variant="separator">
      <MarkerContent>Today</MarkerContent>
    </Marker>
  ),
}

export const Border: Story = {
  render: () => (
    <Marker variant="border">
      <MarkerContent>Earlier</MarkerContent>
    </Marker>
  ),
}

export const ClassNamePassesThrough: Story = {
  name: "className is applied",
  render: () => (
    <Marker className="max-w-40 truncate" tone="secondary">
      <MarkerContent>A long label that should truncate in the chip</MarkerContent>
    </Marker>
  ),
}
