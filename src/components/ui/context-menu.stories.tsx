/**
 * ContextMenu stories (docs/guidelines.md#testing).
 *
 * Radix opens a context menu only on a pointer event, so the story renders the trigger
 * region. The menu's surface and rows are covered by the DropdownMenu open-menu story,
 * which uses the same recipe.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuTrigger
} from './context-menu';

const meta = {
	title: 'Components/ContextMenu',
	component: ContextMenu,
	render: () => (
		<ContextMenu>
			<ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-lg border-2 border-dashed border-default-200 text-sm text-muted-foreground">
				Right-click this area
			</ContextMenuTrigger>
			<ContextMenuContent className="w-56">
				<ContextMenuItem>
					Copy
					<ContextMenuShortcut>⌘C</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuItem tone="primary">Share</ContextMenuItem>
				<ContextMenuItem disabled>Paste</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem variant="destructive">Delete</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	)
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
