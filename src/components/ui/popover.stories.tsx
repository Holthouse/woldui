/**
 * Popover stories (docs/guidelines.md#testing).
 *
 * The popover is portalled into document.body, so axe checks it only once it is open. Each
 * story opens it in `play` and waits for it to mount before the a11y pass runs.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@woldui/react/components/ui/button';
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger
} from '@woldui/react/components/ui/popover';

type DemoArgs = {
	side: 'top' | 'right' | 'bottom' | 'left';
	showArrow: boolean;
};

function PopoverDemo({ side, showArrow }: DemoArgs) {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="bordered">Open popover</Button>
			</PopoverTrigger>
			<PopoverContent side={side} showArrow={showArrow} aria-label="Reminder settings">
				<PopoverHeader>
					<PopoverTitle>Remind me</PopoverTitle>
					<PopoverDescription>We will notify you before the task is due.</PopoverDescription>
				</PopoverHeader>
			</PopoverContent>
		</Popover>
	);
}

/** Opens the popover, then waits for it to mount, so the a11y pass sees it. */
async function openPopover({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open popover' }));
	await waitFor(() => expect(document.querySelector('[data-slot="popover-content"]')).not.toBeNull());
}

const meta = {
	title: 'Components/Popover',
	component: PopoverDemo,
	args: { side: 'bottom', showArrow: false },
	argTypes: {
		side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
		showArrow: { control: 'boolean' }
	},
	play: openPopover
} satisfies Meta<typeof PopoverDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithArrow: Story = { args: { showArrow: true } };

export const Top: Story = { args: { side: 'top', showArrow: true } };
