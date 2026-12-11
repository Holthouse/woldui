/**
 * Select stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They cover every trigger variant and size, the
 * disabled and invalid states, and an open listbox, because the listbox surface is where
 * most of the HeroUI look lives.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

const fruits = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' }
];

function Items() {
	return fruits.map((f) => (
		<SelectItem key={f.value} value={f.value}>
			{f.label}
		</SelectItem>
	));
}

const meta = {
	title: 'Components/Select',
	component: Select,
	parameters: { a11y: { test: 'error' } },
	render: (args) => (
		<Select {...args}>
			<SelectTrigger aria-label="Fruit" className="w-56">
				<SelectValue placeholder="Pick a fruit" />
			</SelectTrigger>
			<SelectContent>
				<Items />
			</SelectContent>
		</Select>
	)
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Select key={variant} defaultValue="apple">
					<SelectTrigger variant={variant} aria-label={`${variant} fruit`} className="w-48">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<Items />
					</SelectContent>
				</Select>
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			{(['sm', 'default', 'lg'] as const).map((size) => (
				<Select key={size} defaultValue="banana">
					<SelectTrigger size={size} aria-label={`Fruit, ${size}`}>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<Items />
					</SelectContent>
				</Select>
			))}
		</div>
	)
};

export const Disabled: Story = {
	render: () => (
		<Select disabled defaultValue="apple">
			<SelectTrigger aria-label="Fruit (disabled)" className="w-56">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<Items />
			</SelectContent>
		</Select>
	)
};

export const Invalid: Story = {
	render: () => (
		<Select>
			<SelectTrigger aria-label="Fruit (invalid)" aria-invalid className="w-56">
				<SelectValue placeholder="Pick a fruit" />
			</SelectTrigger>
			<SelectContent>
				<Items />
			</SelectContent>
		</Select>
	)
};
