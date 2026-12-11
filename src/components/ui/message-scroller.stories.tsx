import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bubble, BubbleContent, BubbleGroup } from "./bubble"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"

const messages = [
  "The launch checklist is ready for review.",
  "Great, who is signing off on the copy?",
  "Maya has the copy. I have the screenshots.",
  "Can we ship on Thursday?",
  "Thursday works. I will book the release window.",
  "Perfect, thanks!",
]

const meta = {
  title: "Components/UI/Message Scroller",
  component: MessageScroller,
  decorators: [
    (Story) => (
      <MessageScrollerProvider>
        <Story />
      </MessageScrollerProvider>
    ),
  ],
} satisfies Meta<typeof MessageScroller>

export default meta
type Story = StoryObj<typeof meta>

export const Conversation: Story = {
  render: () => (
    <MessageScroller className="h-56 w-full max-w-md rounded-xl border border-border">
      <MessageScrollerViewport aria-label="Conversation" className="p-3">
        <MessageScrollerContent>
          <BubbleGroup>
            {messages.map((text, i) => (
              <MessageScrollerItem key={i} messageId={String(i)}>
                <Bubble
                  align={i % 2 ? "end" : "start"}
                  variant={i % 2 ? "secondary" : "default"}
                >
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </BubbleGroup>
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  ),
}

export const ScrollToStart: Story = {
  name: "Scroll-to-start button",
  render: () => (
    <MessageScroller className="h-56 w-full max-w-md rounded-xl border border-border">
      <MessageScrollerViewport aria-label="Conversation" className="p-3">
        <MessageScrollerContent>
          <BubbleGroup>
            {messages.map((text, i) => (
              <MessageScrollerItem key={i} messageId={String(i)}>
                <Bubble variant="muted">
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </BubbleGroup>
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton direction="start" />
    </MessageScroller>
  ),
}
