/**
 * ButtonGroup stories (docs/guidelines.md#testing).
 *
 * Each story is a render + axe test. They cover each Button look inside a group, every
 * tone and size, a vertical group, a group with text and a separator, and a disabled
 * group, because the joins are where a group can show double borders or mismatched corners.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './button-group';

const meta = {
	title: 'Components/ButtonGroup',
	component: ButtonGroup,
	parameters: { a11y: { test: 'error' } },
	args: { 'aria-label': 'Text alignment' },
	render: (args) => (
		<ButtonGroup {...args}>
			<Button>Left</Button>
			<Button>Centre</Button>
			<Button>Right</Button>
		</ButtonGroup>
	)
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			{(['solid', 'flat', 'bordered', 'faded', 'light', 'ghost'] as const).map((variant) => (
				<ButtonGroup key={variant} aria-label={`${variant} group`}>
					<Button variant={variant}>One</Button>
					<Button variant={variant}>Two</Button>
					<Button variant={variant}>Three</Button>
				</ButtonGroup>
			))}
		</div>
	)
};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			{(['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map((tone) => (
				<div key={tone} className="flex items-center gap-4">
					<ButtonGroup aria-label={`${tone} flat group`}>
						<Button variant="flat" tone={tone}>One</Button>
						<Button variant="flat" tone={tone}>Two</Button>
					</ButtonGroup>
					<ButtonGroup aria-label={`${tone} bordered group`}>
						<Button variant="bordered" tone={tone}>One</Button>
						<Button variant="bordered" tone={tone}>Two</Button>
					</ButtonGroup>
				</div>
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			{(['xs', 'sm', 'default', 'lg'] as const).map((size) => (
				<ButtonGroup key={size} aria-label={`${size} group`}>
					<Button variant="bordered" size={size}>One</Button>
					<ButtonGroupText size={size}>Text</ButtonGroupText>
					<Button variant="bordered" size={size}>Two</Button>
				</ButtonGroup>
			))}
		</div>
	)
};

export const Vertical: Story = {
	render: () => (
		<ButtonGroup orientation="vertical" aria-label="Stacking">
			<Button variant="bordered">Top</Button>
			<Button variant="bordered">Middle</Button>
			<Button variant="bordered">Bottom</Button>
		</ButtonGroup>
	)
};

export const WithTextAndSeparator: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			<ButtonGroup aria-label="Amount">
				<ButtonGroupText>$</ButtonGroupText>
				<Button variant="bordered">Add</Button>
			</ButtonGroup>
			<ButtonGroup aria-label="Pagination">
				<Button variant="flat">Prev</Button>
				<ButtonGroupSeparator />
				<Button variant="flat">Next</Button>
			</ButtonGroup>
		</div>
	)
};

export const Disabled: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-4">
			{(['solid', 'flat', 'bordered', 'ghost'] as const).map((variant) => (
				<ButtonGroup key={variant} aria-label={`${variant}, disabled`}>
					<Button variant={variant} disabled>One</Button>
					<Button variant={variant} disabled>Two</Button>
				</ButtonGroup>
			))}
		</div>
	)
};

export const Rtl: Story = {
	render: () => (
		<div dir="rtl" className="flex flex-col items-start gap-4">
			<ButtonGroup aria-label="Alignment, right to left">
				<Button variant="bordered">أ</Button>
				<Button variant="bordered">ب</Button>
				<Button variant="bordered">ج</Button>
			</ButtonGroup>
			<ButtonGroup aria-label="Sizes, right to left">
				<Button variant="flat" size="sm">one</Button>
				<ButtonGroupText size="sm">text</ButtonGroupText>
				<Button variant="flat" size="sm">two</Button>
			</ButtonGroup>
		</div>
	)
};
