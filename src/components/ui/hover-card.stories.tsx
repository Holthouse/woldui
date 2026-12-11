/**
 * Hover Card stories (docs/guidelines.md#testing).
 *
 * The card is portalled into document.body and opens on hover, so axe checks it only once
 * it is open. Each story hovers the trigger in `play` and waits for the card to mount.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '@woldui/react/components/ui/button';
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger
} from '@woldui/react/components/ui/hover-card';

type DemoArgs = {
	showArrow: boolean;
};

function HoverCardDemo({ showArrow }: DemoArgs) {
	return (
		<HoverCard openDelay={0}>
			<HoverCardTrigger asChild>
				<Button variant="bordered">@ada</Button>
			</HoverCardTrigger>
			<HoverCardContent showArrow={showArrow}>
				<p className="font-semibold text-foreground">Ada Lovelace</p>
				<p className="text-muted-foreground">Designs the analytical engine notes. Joined in 2024.</p>
			</HoverCardContent>
		</HoverCard>
	);
}

/** Hovers the trigger, then waits for the card to mount, so the a11y pass sees it. */
async function hoverCard({ canvasElement }: { canvasElement: HTMLElement }) {
	await userEvent.hover(within(canvasElement).getByRole('button', { name: '@ada' }));
	await waitFor(() => expect(document.querySelector('[data-slot="hover-card-content"]')).not.toBeNull());
}

const meta = {
	title: 'Components/Hover Card',
	component: HoverCardDemo,
	args: { showArrow: false },
	argTypes: { showArrow: { control: 'boolean' } },
	play: hoverCard
} satisfies Meta<typeof HoverCardDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithArrow: Story = { args: { showArrow: true } };
