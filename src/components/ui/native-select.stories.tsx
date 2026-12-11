/**
 * NativeSelect stories (docs/guidelines.md#testing).
 *
 * The closed control is the only part styled here, so the stories cover its variants,
 * sizes, disabled and invalid states, each run through axe.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from './native-select';

const meta = {
	title: 'Components/NativeSelect',
	component: NativeSelect,
	args: {
		'aria-label': 'Sort order',
		defaultValue: 'newest',
		children: (
			<>
				<NativeSelectOption value="newest">Newest</NativeSelectOption>
				<NativeSelectOption value="oldest">Oldest</NativeSelectOption>
			</>
		)
	}
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGroups: Story = {
	args: {
		children: (
			<>
				<NativeSelectOptGroup label="Recent">
					<NativeSelectOption value="newest">Newest</NativeSelectOption>
				</NativeSelectOptGroup>
				<NativeSelectOptGroup label="Older">
					<NativeSelectOption value="oldest">Oldest</NativeSelectOption>
				</NativeSelectOptGroup>
			</>
		)
	}
};

export const Variants: Story = {
	render: (args) => (
		<div className="grid grid-cols-2 gap-4">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<NativeSelect key={variant} {...args} variant={variant} aria-label={`Sort order, ${variant}`} />
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: (args) => (
		<div className="flex flex-wrap items-center gap-3">
			{(['sm', 'default', 'lg'] as const).map((size) => (
				<NativeSelect key={size} {...args} size={size} aria-label={`Sort order, ${size}`} />
			))}
		</div>
	)
};

export const Disabled: Story = {
	args: { disabled: true }
};

export const Invalid: Story = {
	args: { 'aria-invalid': true }
};
