/**
 * Textarea stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They cover every look (`variant`) and size, the
 * disabled and invalid states, and a filled box, since the autosize only shows once there
 * is text to grow with.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './textarea';

const meta = {
	title: 'Components/Textarea',
	component: Textarea,
	parameters: { a11y: { test: 'error' } },
	args: { 'aria-label': 'Message', placeholder: 'Write a message', className: 'w-72' }
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Textarea
					key={variant}
					variant={variant}
					aria-label={`${variant} message`}
					placeholder="Write a message"
					className="w-72"
				/>
			))}
		</div>
	)
};

export const Filled: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Textarea
					key={variant}
					variant={variant}
					aria-label={`${variant} notes`}
					defaultValue={'First line of a note.\nSecond line, which the box grows to show.'}
					className="w-72"
				/>
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-start gap-3">
			{(['sm', 'default', 'lg'] as const).map((size) => (
				<Textarea
					key={size}
					size={size}
					aria-label={`Message, ${size}`}
					placeholder="Write a message"
					className="w-64"
				/>
			))}
		</div>
	)
};

export const Disabled: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Textarea
					key={variant}
					variant={variant}
					disabled
					aria-label={`${variant}, disabled`}
					defaultValue="Read only"
					className="w-72"
				/>
			))}
		</div>
	)
};

export const Invalid: Story = {
	render: () => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<Textarea
					key={variant}
					variant={variant}
					aria-invalid="true"
					aria-label={`${variant}, invalid`}
					defaultValue="Too short"
					className="w-72"
				/>
			))}
		</div>
	)
};
