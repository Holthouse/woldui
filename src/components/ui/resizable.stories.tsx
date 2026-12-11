import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./resizable"

const meta = {
  title: "Components/Resizable",
  component: ResizablePanelGroup,
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-48 max-w-xl rounded-md border"
    >
      <ResizablePanel defaultSize="35" minSize="20">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-sm font-medium">Files<button type="button" className="rounded-md bg-default-100 px-3 py-1 text-xs">Focusable</button></div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize file list" />
      <ResizablePanel defaultSize="65">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-sm font-medium">Editor<button type="button" className="rounded-md bg-default-100 px-3 py-1 text-xs">Focusable</button></div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const Vertical: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="vertical"
      className="h-64 max-w-xl rounded-md border"
    >
      <ResizablePanel defaultSize="40">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-sm font-medium">Top<button type="button" className="rounded-md bg-default-100 px-3 py-1 text-xs">Focusable</button></div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize top pane" />
      <ResizablePanel defaultSize="60">
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-sm font-medium">Bottom<button type="button" className="rounded-md bg-default-100 px-3 py-1 text-xs">Focusable</button></div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
