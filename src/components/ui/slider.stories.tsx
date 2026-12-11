/**
 * Slider stories (docs/guidelines.md#testing).
 *
 * Every size and tone, a range, and the disabled state. Each thumb is named through a
 * labelled wrapper, so axe has an accessible name to check.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './slider';

const meta = {
	title: 'Components/Slider',
	component: Slider,
	args: { defaultValue: [40], max: 100, step: 1, 'aria-label': 'Volume' },
	decorators: [(Story) => <div className="w-80"><Story /></div>]
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<Slider key={size} size={size} defaultValue={[40]} aria-label={`Volume (${size})`} />
			))}
		</div>
	)
};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map((tone) => (
				<Slider key={tone} tone={tone} defaultValue={[60]} aria-label={`Volume (${tone})`} />
			))}
		</div>
	)
};

export const Range: Story = {
	args: { defaultValue: [20, 70], minStepsBetweenThumbs: 1, 'aria-label': 'Price range' }
};

export const Disabled: Story = {
	args: { disabled: true, 'aria-label': 'Volume (disabled)' }
};
