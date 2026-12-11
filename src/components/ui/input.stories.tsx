/**
 * Input stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They cover every look (`variant`) and height (`size`),
 * the disabled and invalid states, and the file input, whose button is a separate control
 * that has to stay themed.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './input';

const meta = {
	title: 'Components/Input',
	component: Input,
	parameters: { a11y: { test: 'error' } },
	args: { 'aria-label': 'Email', placeholder: 'you@example.com', className: 'w-64' }
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Input
					key={variant}
					variant={variant}
					aria-label={`${variant} email`}
					placeholder="you@example.com"
					className="w-56"
				/>
			))}
		</div>
	)
};

export const Filled: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Input
					key={variant}
					variant={variant}
					aria-label={`${variant} name`}
					defaultValue="Ada Lovelace"
					className="w-56"
				/>
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			{(['sm', 'default', 'lg'] as const).map((size) => (
				<Input
					key={size}
					size={size}
					aria-label={`Email, ${size}`}
					placeholder="you@example.com"
					className="w-56"
				/>
			))}
		</div>
	)
};

export const Disabled: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Input
					key={variant}
					variant={variant}
					disabled
					aria-label={`${variant}, disabled`}
					defaultValue="Read only"
					className="w-56"
				/>
			))}
		</div>
	)
};

export const Invalid: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Input
					key={variant}
					variant={variant}
					aria-invalid="true"
					aria-label={`${variant}, invalid`}
					defaultValue="not-an-email"
					className="w-56"
				/>
			))}
		</div>
	)
};

export const File: Story = {
	args: { type: 'file', 'aria-label': 'Attachment', placeholder: undefined },
	render: (args) => <Input {...args} className="w-64 cursor-pointer" />
};
