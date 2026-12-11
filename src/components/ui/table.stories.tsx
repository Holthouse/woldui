import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"

const invoices = [
  { id: "INV-1042", client: "Northwind", status: "Paid", hours: 32 },
  { id: "INV-1043", client: "Contoso", status: "Pending", hours: 18 },
  { id: "INV-1044", client: "Fabrikam", status: "Overdue", hours: 24 },
  { id: "INV-1045", client: "Tailspin", status: "Paid", hours: 12 },
]

const meta = {
  title: "Components/Table",
  component: Table,
  args: { isStriped: false },
  render: (args) => (
    <Table {...args}>
      <TableCaption>Invoices issued in September.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Hours</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.client}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell className="text-right tabular-nums">
              {invoice.hours}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Striped: Story = {
  args: { isStriped: true },
}

export const WithFooter: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-right">Hours</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell className="text-right tabular-nums">
              {invoice.hours}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right tabular-nums">
            {invoices.reduce((sum, invoice) => sum + invoice.hours, 0)}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const Selected: Story = {
  args: { isStriped: true },
  render: (args) => (
    <Table {...args} aria-label="Invoices">
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Client</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => (
          <TableRow
            key={invoice.id}
            data-state={index === 0 ? "selected" : undefined}
          >
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.client}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
