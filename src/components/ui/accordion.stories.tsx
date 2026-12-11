import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  args: { type: "single", collapsible: true },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

const rows = [
  { value: "one", title: "What is WoldUI?", body: "A design system that reproduces HeroUI v2's look on shadcn and Radix." },
  { value: "two", title: "Does it depend on HeroUI?", body: "No. The theme is written out in full, and nothing imports HeroUI." },
  { value: "three", title: "Can I retune the theme?", body: "Yes, by overriding the CSS variables in globals.css after importing it." },
]

function Rows({ disabledThree = false }: { disabledThree?: boolean }) {
  return rows.map((row) => (
    <AccordionItem key={row.value} value={row.value} disabled={disabledThree && row.value === "three"}>
      <AccordionTrigger>{row.title}</AccordionTrigger>
      <AccordionContent>{row.body}</AccordionContent>
    </AccordionItem>
  ))
}

export const Default: Story = {
  render: (args) => (
    <div className="w-[28rem]">
      <Accordion {...args}>
        <Rows />
      </Accordion>
    </div>
  ),
}

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[28rem] flex-col gap-8">
      {(["light", "shadow", "bordered", "splitted"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">{variant}</span>
          <Accordion {...args} variant={variant}>
            <Rows />
          </Accordion>
        </div>
      ))}
    </div>
  ),
}

export const Multiple: Story = {
  args: { type: "multiple" },
  render: (args) => (
    <div className="w-[28rem]">
      <Accordion {...args} variant="shadow">
        <Rows />
      </Accordion>
    </div>
  ),
}

export const DisabledItem: Story = {
  render: (args) => (
    <div className="w-[28rem]">
      <Accordion {...args} variant="bordered">
        <Rows disabledThree />
      </Accordion>
    </div>
  ),
}
