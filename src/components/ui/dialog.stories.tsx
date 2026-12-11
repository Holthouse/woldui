/**
 * Dialog stories (docs/guidelines.md#testing).
 *
 * The dialog is portalled into document.body, so axe checks it only once it is open.
 * Every story therefore opens the dialog in `play`, and waits for it to be in the DOM,
 * before the a11y pass runs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@woldui/react/components/ui/button';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	type DialogBackdrop,
	type DialogSize
} from '@woldui/react/components/ui/dialog';

type DemoArgs = {
	size: DialogSize;
	backdrop: DialogBackdrop;
	showCloseButton: boolean;
};

function DialogDemo({ size, backdrop, showCloseButton }: DemoArgs) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="bordered">Open dialog</Button>
			</DialogTrigger>
			<DialogContent size={size} backdrop={backdrop} showCloseButton={showCloseButton}>
				<DialogHeader>
					<DialogTitle>Share project</DialogTitle>
					<DialogDescription>
						Anyone on your team can view the project once it is shared.
					</DialogDescription>
				</DialogHeader>
				<div className="px-6 text-sm text-foreground">
					Viewers can comment, but only editors can change tasks.
				</div>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="bordered">Cancel</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button>Share</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

/** Opens the dialog, then waits for it to mount, so the a11y pass sees it. */
async function openDialog({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open dialog' }));
	await waitFor(() => expect(document.querySelector('[data-slot="dialog-content"]')).not.toBeNull());
}

const meta = {
	title: 'Components/Dialog',
	component: DialogDemo,
	args: { size: 'md', backdrop: 'opaque', showCloseButton: true },
	argTypes: {
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', 'full']
		},
		backdrop: { control: 'inline-radio', options: ['opaque', 'blur', 'transparent'] },
		showCloseButton: { control: 'boolean' }
	},
	play: openDialog
} satisfies Meta<typeof DialogDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ExtraSmall: Story = { args: { size: 'xs' } };

export const Large: Story = { args: { size: 'lg' } };

export const FullScreen: Story = { args: { size: 'full' } };

export const BlurredBackdrop: Story = { args: { backdrop: 'blur' } };

export const TransparentBackdrop: Story = { args: { backdrop: 'transparent' } };

export const WithoutCloseButton: Story = {
	args: { showCloseButton: false }
};
