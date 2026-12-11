/**
 * Spinner stories (docs/guidelines.md#testing).
 *
 * Every variant, size and tone, plus the two ways a spinner is used: standing alone with
 * its own name, and inside a busy button where it is decorative. axe checks that the
 * standalone spinners are named and the decorative one is hidden.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button';
import { Spinner } from './spinner';

const meta = {
	title: 'Components/Spinner',
	component: Spinner
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="flex items-center gap-6">
			<Spinner size="md" tone="primary" variant="default" aria-label="Loading (default)" />
			<Spinner size="md" tone="primary" variant="simple" aria-label="Loading (simple)" />
			<Spinner size="md" tone="primary" variant="dots" aria-label="Loading (dots)" />
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex items-center gap-6">
			{(['default', 'sm', 'md', 'lg'] as const).map((size) => (
				<Spinner key={size} size={size} tone="primary" aria-label={`Loading (${size})`} />
			))}
		</div>
	)
};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col gap-4">
			{(['default', 'simple', 'dots'] as const).map((variant) => (
				<div key={variant} className="flex items-center gap-6">
					{(['current', 'default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map(
						(tone) => (
							<Spinner
								key={tone}
								size="md"
								tone={tone}
								variant={variant}
								aria-label={`Loading (${variant}, ${tone})`}
							/>
						)
					)}
				</div>
			))}
		</div>
	)
};

export const InAButton: Story = {
	name: 'In a busy button',
	render: () => (
		<div className="flex items-center gap-3">
			<Button disabled aria-busy>
				<Spinner aria-hidden />
				Saving…
			</Button>
			<Button variant="flat" tone="secondary" disabled aria-busy>
				<Spinner aria-hidden variant="simple" />
				Uploading…
			</Button>
		</div>
	)
};
