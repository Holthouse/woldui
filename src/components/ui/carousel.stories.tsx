import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel"

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  render: (args) => (
    <div className="mx-auto w-80 px-12">
      <Carousel {...args}>
        <CarouselContent>
          {["One", "Two", "Three"].map((label) => (
            <CarouselItem key={label}>
              <div className="flex h-40 items-center justify-center rounded-lg bg-content2 text-sm">
                Slide {label}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="mx-auto h-64 w-48 py-12">
      <Carousel {...args}>
        <CarouselContent className="h-full">
          {["One", "Two", "Three"].map((label) => (
            <CarouselItem key={label}>
              <div className="flex h-40 items-center justify-center rounded-lg bg-content2 text-sm">
                Slide {label}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}
