import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleAlert, FileText, ImageIcon, RotateCcw } from "lucide-react"
import { Spinner } from "./spinner"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment"

const meta = {
  title: "Components/UI/Attachment",
  component: Attachment,
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

export const States: Story = {
  render: () => (
    <AttachmentGroup className="w-full max-w-2xl flex-wrap">
      <Attachment state="idle">
        <AttachmentMedia>
          <FileText aria-hidden />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>notes.md</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>wireframes.png</AttachmentTitle>
          <AttachmentDescription>Uploading… 42%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <CircleAlert aria-hidden />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>recording.mov</AttachmentTitle>
          <AttachmentDescription>Too large (max 50 MB)</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry recording.mov">
            <RotateCcw aria-hidden />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="done">
        <AttachmentMedia>
          <ImageIcon aria-hidden />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>logo.svg</AttachmentTitle>
          <AttachmentDescription>12 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["xs", "sm", "default"] as const).map((size) => (
        <Attachment key={size} size={size} state="done">
          <AttachmentMedia>
            <FileText aria-hidden />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{size}.pdf</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Attachment orientation="vertical" state="done">
      <AttachmentMedia variant="image">
        <img alt="Logo preview" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>logo.svg</AttachmentTitle>
        <AttachmentDescription>12 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
}

export const IdleDropTarget: Story = {
  name: "Idle drop target",
  render: () => (
    <Attachment state="idle">
      <AttachmentMedia>
        <FileText aria-hidden />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Drop a file here</AttachmentTitle>
        <AttachmentDescription>Up to 50 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
}
