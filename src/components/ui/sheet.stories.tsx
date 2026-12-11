/**
 * Sheet stories (docs/guidelines.md#testing).
 *
 * The sheet is portalled into document.body, so axe checks it only once it is open. Each
 * story opens it in `play` and waits for it to mount before the a11y pass runs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@woldui/react/components/ui/button';
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	type SheetBackdrop
} from '@woldui/react/components/ui/sheet';

type DemoArgs = {
	side: 'top' | 'right' | 'bottom' | 'left';
	backdrop: SheetBackdrop;
};

function SheetDemo({ side, backdrop }: DemoArgs) {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant="bordered">Open sheet</Button>
			</SheetTrigger>
			<SheetContent side={side} backdrop={backdrop}>
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
					<SheetDescription>Narrow the list to what you need.</SheetDescription>
				</SheetHeader>
				<div className="px-6 text-sm text-foreground">Show only tasks assigned to me.</div>
				<SheetFooter>
					<Button>Apply</Button>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}

/** Opens the sheet, then waits for it to mount, so the a11y pass sees it. */
async function openSheet({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open sheet' }));
	await waitFor(() => expect(document.querySelector('[data-slot="sheet-content"]')).not.toBeNull());
}

const meta = {
	title: 'Components/Sheet',
	component: SheetDemo,
	args: { side: 'right', backdrop: 'opaque' },
	argTypes: {
		side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
		backdrop: { control: 'inline-radio', options: ['opaque', 'blur', 'transparent'] }
	},
	play: openSheet
} satisfies Meta<typeof SheetDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Right: Story = {};

export const Left: Story = { args: { side: 'left' } };

export const Top: Story = { args: { side: 'top' } };

export const Bottom: Story = { args: { side: 'bottom' } };

export const BlurredBackdrop: Story = { args: { backdrop: 'blur' } };
