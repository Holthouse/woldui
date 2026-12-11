/**
 * Alert Dialog stories (docs/guidelines.md#testing).
 *
 * The dialog is portalled into document.body, so axe checks it only once it is open. Each
 * story opens it in `play` and waits for it to mount before the a11y pass runs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Trash2 } from 'lucide-react';
import { Button } from '@woldui/react/components/ui/button';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
	AlertDialogTrigger,
	type AlertDialogBackdrop
} from '@woldui/react/components/ui/alert-dialog';

type DemoArgs = {
	size: 'default' | 'sm';
	backdrop: AlertDialogBackdrop;
	withMedia: boolean;
	destructive: boolean;
};

function AlertDialogDemo({ size, backdrop, withMedia, destructive }: DemoArgs) {
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button variant={destructive ? 'flat' : 'bordered'} tone={destructive ? 'danger' : 'default'}>
					Delete project
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent size={size} backdrop={backdrop}>
				<AlertDialogHeader>
					{withMedia && (
						<AlertDialogMedia>
							<Trash2 aria-hidden />
						</AlertDialogMedia>
					)}
					<AlertDialogTitle>Delete this project?</AlertDialogTitle>
					<AlertDialogDescription>
						Every task and file in it goes too. This cannot be undone.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						variant={destructive ? 'flat' : 'default'}
						tone={destructive ? 'danger' : 'primary'}
					>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

/** Opens the dialog, then waits for it to mount, so the a11y pass sees it. */
async function openAlertDialog({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.click(within(canvasElement).getByRole('button', { name: 'Delete project' }));
	await waitFor(() =>
		expect(document.querySelector('[data-slot="alert-dialog-content"]')).not.toBeNull()
	);
}

const meta = {
	title: 'Components/Alert Dialog',
	component: AlertDialogDemo,
	args: { size: 'default', backdrop: 'opaque', withMedia: false, destructive: true },
	argTypes: {
		size: { control: 'inline-radio', options: ['default', 'sm'] },
		backdrop: { control: 'inline-radio', options: ['opaque', 'blur', 'transparent'] },
		withMedia: { control: 'boolean' },
		destructive: { control: 'boolean' }
	},
	play: openAlertDialog
} satisfies Meta<typeof AlertDialogDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 'sm' } };

export const WithMedia: Story = { args: { withMedia: true } };

export const Neutral: Story = { args: { destructive: false } };

export const BlurredBackdrop: Story = { args: { backdrop: 'blur' } };
