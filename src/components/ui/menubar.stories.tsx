/**
 * Menubar stories (docs/guidelines.md#testing).
 *
 * The Menubar root takes a `defaultValue` naming the open menu, so the open File menu can
 * be shown without a pointer. It shows every item tone, a destructive row, a shortcut and
 * a section title, each run through axe.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarLabel,
	MenubarMenu,
	MenubarSeparator,
	MenubarShortcut,
	MenubarTrigger
} from './menubar';

const meta = {
	title: 'Components/Menubar',
	component: Menubar,
	render: (args) => (
		<Menubar {...args}>
			<MenubarMenu value="file">
				<MenubarTrigger>File</MenubarTrigger>
				<MenubarContent>
					<MenubarLabel>Document</MenubarLabel>
					<MenubarItem>
						New tab
						<MenubarShortcut>⌘T</MenubarShortcut>
					</MenubarItem>
					<MenubarItem tone="primary">Share</MenubarItem>
					<MenubarItem tone="success">Publish</MenubarItem>
					<MenubarItem tone="warning">Archive</MenubarItem>
					<MenubarItem disabled>Duplicate</MenubarItem>
					<MenubarSeparator />
					<MenubarItem variant="destructive">Delete</MenubarItem>
				</MenubarContent>
			</MenubarMenu>
			<MenubarMenu value="edit">
				<MenubarTrigger>Edit</MenubarTrigger>
				<MenubarContent>
					<MenubarItem>Undo</MenubarItem>
					<MenubarItem>Redo</MenubarItem>
				</MenubarContent>
			</MenubarMenu>
		</Menubar>
	)
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: { defaultValue: 'file' }
};

export const Closed: Story = {};
