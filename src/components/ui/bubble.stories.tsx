import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "./bubble"

const meta = {
  title: "Components/UI/Bubble",
  component: Bubble,
  decorators: [
    (Story) => (
      <BubbleGroup className="w-full max-w-md" role="log" aria-label="Conversation">
        <Story />
      </BubbleGroup>
    ),
  ],
} satisfies Meta<typeof Bubble>

export default meta
type Story = StoryObj<typeof meta>

const surfaces = [
  "solid",
  "flat",
  "faded",
  "bordered",
  "light",
  "shadow",
] as const

const tones = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const

export const Conversation: Story = {
  render: () => (
    <>
      <Bubble variant="muted">
        <BubbleContent>Is the new onboarding flow ready for review?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Almost. I&apos;m finishing the empty states.</BubbleContent>
      </Bubble>
    </>
  ),
}

export const Surfaces: Story = {
  name: "Every surface",
  render: () => (
    <>
      {surfaces.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent className="capitalize">{variant}</BubbleContent>
        </Bubble>
      ))}
    </>
  ),
}

export const Tones: Story = {
  name: "Every tone, solid and flat",
  render: () => (
    <>
      {tones.map((tone) => (
        <Bubble key={tone} variant="solid" tone={tone}>
          <BubbleContent className="capitalize">{tone}</BubbleContent>
        </Bubble>
      ))}
      {tones.map((tone) => (
        <Bubble key={`flat-${tone}`} variant="flat" tone={tone}>
          <BubbleContent className="capitalize">{tone}</BubbleContent>
        </Bubble>
      ))}
    </>
  ),
}

export const LegacyNames: Story = {
  name: "Legacy variant names",
  render: () => (
    <>
      {(
        ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const
      ).map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent className="capitalize">{variant}</BubbleContent>
        </Bubble>
      ))}
    </>
  ),
}

export const Sent: Story = {
  name: "Sent and received",
  render: () => (
    <>
      <Bubble variant="muted">
        <BubbleContent>The staging deploy is green.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Great, promoting it now.</BubbleContent>
      </Bubble>
    </>
  ),
}

export const Reactions: Story = {
  render: () => (
    <>
      <Bubble variant="muted" className="mb-4">
        <BubbleContent>The release is out. Thanks, everyone!</BubbleContent>
        <BubbleReactions>
          <span aria-hidden>🎉 4</span>
          <span className="sr-only">4 people reacted with a party popper</span>
        </BubbleReactions>
      </Bubble>
    </>
  ),
}

export const Interactive: Story = {
  name: "Interactive content",
  render: () => (
    <Bubble variant="flat" tone="primary">
      <BubbleContent asChild>
        <button type="button">Open the release notes</button>
      </BubbleContent>
    </Bubble>
  ),
}

export const Disabled: Story = {
  name: "Disabled interactive content",
  render: () => (
    <Bubble variant="flat" tone="default">
      <BubbleContent asChild>
        <button type="button" disabled>
          Unavailable while offline
        </button>
      </BubbleContent>
    </Bubble>
  ),
}
