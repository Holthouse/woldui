/**
 * Tooltip stories (docs/guidelines.md#testing).
 *
 * The tooltip is portalled into document.body and opens on hover, so axe checks it only
 * once it is open. Each story hovers the trigger in `play` and waits for the tooltip to
 * mount. Stories that show a tone or a size render the tooltip open, so axe checks its
 * contrast.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Bell } from 'lucide-react';
import { Button } from '@woldui/react/components/ui/button';
import { Kbd } from '@woldui/react/components/ui/kbd';
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
	type TooltipSize,
	type TooltipTone
} from '@woldui/react/components/ui/tooltip';

type DemoArgs = {
	tone: TooltipTone;
	size: TooltipSize;
	showArrow: boolean;
};

function TooltipDemo({ tone, size, showArrow }: DemoArgs) {
	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button size="icon" variant="bordered" aria-label="Notifications">
						<Bell aria-hidden />
					</Button>
				</TooltipTrigger>
				<TooltipContent tone={tone} size={size} showArrow={showArrow}>
					Notifications
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}

/** Hovers the trigger, then waits for the tooltip to mount, so the a11y pass sees it. */
async function hoverTooltip({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Notifications' }));
	await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).not.toBeNull());
}

const meta = {
	title: 'Components/Tooltip',
	component: TooltipDemo,
	args: { tone: 'foreground', size: 'sm', showArrow: false },
	argTypes: {
		tone: {
			control: 'select',
			options: ['foreground', 'default', 'primary', 'secondary', 'success', 'warning', 'danger']
		},
		size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
		showArrow: { control: 'boolean' }
	},
	play: hoverTooltip
} satisfies Meta<typeof TooltipDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithArrow: Story = { args: { showArrow: true } };

export const SurfaceTone: Story = { args: { tone: 'default', showArrow: true } };

export const PrimaryTone: Story = { args: { tone: 'primary' } };

export const SuccessTone: Story = { args: { tone: 'success' } };

export const WarningTone: Story = { args: { tone: 'warning' } };

export const DangerTone: Story = { args: { tone: 'danger' } };

export const LargeSize: Story = { args: { size: 'lg' } };

/** A keyboard shortcut inside the tooltip, which `kbd` styles for the inverted tone. */
export const WithKbd: Story = {
	render: () => (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger asChild>
					<Button size="icon" variant="bordered" aria-label="Notifications">
						<Bell aria-hidden />
					</Button>
				</TooltipTrigger>
				<TooltipContent>
					Notifications <Kbd>N</Kbd>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	),
	play: hoverTooltip
};
