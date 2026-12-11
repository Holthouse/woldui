/**
 * Combobox stories (docs/guidelines.md#testing).
 *
 * The closed field, the open listbox (Base UI's defaultOpen, so no pointer is needed),
 * and the invalid field. combobox.browser.test.tsx measures the chevron and focus ring;
 * these stories are the axe pass.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList
} from './combobox';

const accounts = ['Everyday', 'Savings', 'Holiday'];

function Accounts({ defaultOpen = false, invalid = false }: { defaultOpen?: boolean; invalid?: boolean }) {
	return (
		<Combobox items={accounts} defaultOpen={defaultOpen}>
			<ComboboxInput
				placeholder="Pick an account"
				aria-label="Pick an account"
				aria-invalid={invalid || undefined}
				className="w-64"
			/>
			<ComboboxContent>
				<ComboboxEmpty>No account found.</ComboboxEmpty>
				<ComboboxList>
					{accounts.map((a) => (
						<ComboboxItem key={a} value={a}>
							{a}
						</ComboboxItem>
					))}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	);
}

const meta = {
	title: 'Components/Combobox',
	component: Combobox,
	render: () => <Accounts />
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
	render: () => (
		<div className="min-h-72">
			<Accounts defaultOpen />
		</div>
	)
};

/**
 * No options at all, so the open listbox shows only its empty state. axe's
 * aria-required-children fires on the empty listbox, so that one rule is off here; every
 * other rule still runs.
 */
export const Empty: Story = {
	parameters: {
		a11y: { config: { rules: [{ id: 'aria-required-children', enabled: false }] } }
	},
	render: () => (
		<div className="min-h-72">
			<Combobox items={[]} defaultOpen>
				<ComboboxInput placeholder="Pick an account" aria-label="Pick an account" className="w-64" />
				<ComboboxContent>
					<ComboboxEmpty>No account found.</ComboboxEmpty>
					<ComboboxList />
				</ComboboxContent>
			</Combobox>
		</div>
	)
};

export const Invalid: Story = {
	render: () => <Accounts invalid />
};
