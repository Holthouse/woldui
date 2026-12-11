/**
 * Progress stories (docs/guidelines.md#testing).
 *
 * Every size and tone, a determinate bar at several values, and the indeterminate state.
 * axe checks that every bar has a name, which is why each story passes aria-label.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './progress';

const meta = {
	title: 'Components/Progress',
	component: Progress,
	args: { value: 60, 'aria-label': 'Upload progress' },
	decorators: [(Story) => <div className="w-80"><Story /></div>]
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<Progress key={size} size={size} value={60} aria-label={`Progress (${size})`} />
			))}
		</div>
	)
};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			{(['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map((tone) => (
				<Progress key={tone} tone={tone} value={60} aria-label={`Progress (${tone})`} />
			))}
		</div>
	)
};

export const Values: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			{[0, 25, 50, 75, 100].map((value) => (
				<Progress key={value} value={value} aria-label={`Progress at ${value}%`} />
			))}
		</div>
	)
};

export const Indeterminate: Story = {
	args: { value: null, 'aria-label': 'Loading results' }
};
