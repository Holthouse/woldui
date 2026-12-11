import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const data = [
  { month: "May", opened: 186, closed: 210 },
  { month: "Jun", opened: 305, closed: 280 },
  { month: "Jul", opened: 237, closed: 250 },
  { month: "Aug", opened: 173, closed: 220 },
  { month: "Sep", opened: 209, closed: 210 },
]

const config = {
  opened: { label: "Opened", color: "var(--chart-1)" },
  closed: { label: "Closed", color: "var(--chart-3)" },
} satisfies ChartConfig

const meta = {
  title: "Components/Chart",
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const chart = (legendTop: boolean) => (
  <ChartContainer config={config} className="h-56 w-full max-w-xl">
    <BarChart accessibilityLayer data={data}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <ChartLegend
        verticalAlign={legendTop ? "top" : "bottom"}
        content={<ChartLegendContent verticalAlign={legendTop ? "top" : "bottom"} />}
      />
      <Bar dataKey="opened" fill="var(--color-opened)" radius={4} />
      <Bar dataKey="closed" fill="var(--color-closed)" radius={4} />
    </BarChart>
  </ChartContainer>
)

export const Default: Story = {
  render: () => chart(false),
}

export const LegendOnTop: Story = {
  render: () => chart(true),
}
