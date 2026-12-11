import type { Meta, StoryObj } from "@storybook/react-vite"
import { FolderOpen, Inbox, Search } from "lucide-react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty"

const meta = {
  title: "Components/Empty",
  component: Empty,
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>
          New messages will appear here once someone writes to you.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button type="button" className="text-sm text-primary-text underline">
          Write a message
        </button>
      </EmptyContent>
    </Empty>
  ),
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Tones: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {(
        [
          ["default", FolderOpen],
          ["primary", Inbox],
          ["secondary", Search],
          ["success", FolderOpen],
          ["warning", Inbox],
          ["danger", Search],
        ] as const
      ).map(([tone, Icon]) => (
        <EmptyMedia key={tone} variant="icon" tone={tone}>
          <Icon />
        </EmptyMedia>
      ))}
    </div>
  ),
}

export const NoResults: Story = {
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon" tone="warning">
          <Search />
        </EmptyMedia>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a shorter search, or check the spelling.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}
