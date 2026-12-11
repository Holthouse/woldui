/**
 * DropdownMenu stories (docs/guidelines.md#testing).
 *
 * The open menu is rendered non-modal. A modal Radix menu hides the rest of the page with
 * aria-hidden, which axe reports as focusable content inside a hidden element; non-modal
 * keeps the page reachable, as it is in use.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@woldui/react/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger
} from './dropdown-menu';

const meta = {
	title: 'Components/DropdownMenu',
	component: DropdownMenu,
	render: () => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="bordered" tone="default">
					Open menu
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuItem>Profile</DropdownMenuItem>
				<DropdownMenuItem>Settings</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The open menu, with every item tone, a destructive row, a shortcut and a section title. */
export const Open: Story = {
	render: () => (
		<DropdownMenu modal={false} defaultOpen>
			<DropdownMenuTrigger asChild>
				<Button variant="bordered" tone="default">
					Project
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-56">
				<DropdownMenuGroup>
					<DropdownMenuLabel>Project</DropdownMenuLabel>
					<DropdownMenuItem>
						Rename
						<DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
					</DropdownMenuItem>
					<DropdownMenuItem tone="primary">Share</DropdownMenuItem>
					<DropdownMenuItem tone="success">Publish</DropdownMenuItem>
					<DropdownMenuItem tone="warning">Archive</DropdownMenuItem>
					<DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem variant="destructive">
					Delete
					<DropdownMenuShortcut>⌫</DropdownMenuShortcut>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
};
