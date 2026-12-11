/**
 * Drawer stories (docs/guidelines.md#testing).
 *
 * The drawer is portalled into document.body, so axe checks it only once it is open. Each
 * story opens it in `play` and waits for it to mount before the a11y pass runs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@woldui/react/components/ui/button';
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
	type DrawerBackdrop
} from '@woldui/react/components/ui/drawer';

type DemoArgs = {
	direction: 'top' | 'bottom' | 'left' | 'right';
	backdrop: DrawerBackdrop;
};

/*
 * Vaul sets `direction` through its own props on the root, not through a class, so the
 * demo passes it straight down. It is not one of the drawer's visual variants.
 */
function DrawerDemo({ direction, backdrop }: DemoArgs) {
	return (
		<Drawer direction={direction}>
			<DrawerTrigger asChild>
				<Button variant="bordered">Open drawer</Button>
			</DrawerTrigger>
			<DrawerContent backdrop={backdrop}>
				<DrawerHeader>
					<DrawerTitle>Notifications</DrawerTitle>
					<DrawerDescription>Three unread, from the last day.</DrawerDescription>
				</DrawerHeader>
				<div className="px-6 text-sm text-foreground">Ada commented on Launch checklist.</div>
				<DrawerFooter>
					<Button>Mark all read</Button>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}

/** Opens the drawer, then waits for it to mount, so the a11y pass sees it. */
async function openDrawer({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open drawer' }));
	await waitFor(() =>
		expect(document.querySelector('[data-slot="drawer-content"]')).not.toBeNull()
	);
}

const meta = {
	title: 'Components/Drawer',
	component: DrawerDemo,
	args: { direction: 'bottom', backdrop: 'opaque' },
	argTypes: {
		direction: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
		backdrop: { control: 'inline-radio', options: ['opaque', 'blur', 'transparent'] }
	},
	play: openDrawer
} satisfies Meta<typeof DrawerDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bottom: Story = {};

export const Right: Story = { args: { direction: 'right' } };

export const Left: Story = { args: { direction: 'left' } };

export const Top: Story = { args: { direction: 'top' } };

export const BlurredBackdrop: Story = { args: { backdrop: 'blur' } };
