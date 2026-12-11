/**
 * Command stories (docs/guidelines.md#testing).
 *
 * cmdk renders its list inline, so the palette itself is what axe checks: the input, the
 * group headings, a highlighted row and a shortcut. The empty state has its own story:
 * cmdk gives the listbox role even with no options, which axe reports as an empty listbox.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandShortcut
} from './command';

const meta = {
	title: 'Components/Command',
	component: Command,
	render: () => (
		<Command className="w-80 border border-divider">
			<CommandInput placeholder="Type a command…" aria-label="Search commands" />
			<CommandList>
				<CommandEmpty>No results.</CommandEmpty>
				<CommandGroup heading="Suggestions">
					<CommandItem value="new-file">
						New file
						<CommandShortcut>⌘N</CommandShortcut>
					</CommandItem>
					<CommandItem value="open">
						Open
						<CommandShortcut>⌘O</CommandShortcut>
					</CommandItem>
				</CommandGroup>
				<CommandGroup heading="Settings">
					<CommandItem value="theme">Change theme</CommandItem>
					<CommandItem value="shortcuts" disabled>
						Keyboard shortcuts
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</Command>
	)
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * cmdk's listbox has no options here, so axe's aria-required-children fires on the
 * library's own markup. That one rule is off for this story; every other rule still runs.
 */
export const Empty: Story = {
	parameters: {
		a11y: { config: { rules: [{ id: 'aria-required-children', enabled: false }] } }
	},
	render: () => (
		<Command className="w-80 border border-divider">
			<CommandInput placeholder="Type a command…" aria-label="Search commands" />
			<CommandList>
				<CommandEmpty>No results.</CommandEmpty>
			</CommandList>
		</Command>
	)
};
