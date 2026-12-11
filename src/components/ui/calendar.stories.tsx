/**
 * Calendar stories (docs/guidelines.md#testing).
 *
 * The states that matter: a single selection, a range, two months, dropdown captions, week
 * numbers, RTL, and disabled days. Dates are fixed so the render is the same every run.
 * Selection is controlled with a no-op, since the stories check the look, not the handler.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar } from './calendar';

const noop = () => {};
const month = new Date(2026, 8, 1);

const meta = {
	title: 'Components/Calendar',
	component: Calendar
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Calendar mode="single" selected={new Date(2026, 8, 15)} onSelect={noop} defaultMonth={month} />
	)
};

export const Range: Story = {
	render: () => (
		<Calendar
			mode="range"
			selected={{ from: new Date(2026, 8, 8), to: new Date(2026, 8, 19) }}
			onSelect={noop}
			defaultMonth={month}
		/>
	)
};

export const TwoMonths: Story = {
	name: 'Two months',
	render: () => (
		<Calendar
			mode="range"
			selected={{ from: new Date(2026, 8, 26), to: new Date(2026, 9, 4) }}
			onSelect={noop}
			numberOfMonths={2}
			defaultMonth={month}
		/>
	)
};

export const Dropdowns: Story = {
	name: 'Dropdown captions',
	render: () => (
		<Calendar
			mode="single"
			selected={new Date(2026, 8, 15)}
			onSelect={noop}
			captionLayout="dropdown"
			defaultMonth={month}
			startMonth={new Date(2020, 0, 1)}
			endMonth={new Date(2030, 11, 1)}
		/>
	)
};

export const WeekNumbers: Story = {
	name: 'Week numbers',
	render: () => (
		<Calendar
			mode="single"
			selected={new Date(2026, 8, 15)}
			onSelect={noop}
			showWeekNumber
			defaultMonth={month}
		/>
	)
};

export const Disabled: Story = {
	name: 'Disabled weekends',
	render: () => (
		<Calendar
			mode="single"
			selected={new Date(2026, 8, 15)}
			onSelect={noop}
			disabled={{ dayOfWeek: [0, 6] }}
			defaultMonth={month}
		/>
	)
};

export const Bordered: Story = {
	name: 'Button variant: bordered',
	render: () => (
		<Calendar
			mode="single"
			selected={new Date(2026, 8, 15)}
			onSelect={noop}
			buttonVariant="bordered"
			defaultMonth={month}
		/>
	)
};

export const RTL: Story = {
	name: 'Right to left',
	render: () => (
		<div dir="rtl">
			<Calendar
				mode="range"
				selected={{ from: new Date(2026, 8, 8), to: new Date(2026, 8, 19) }}
				onSelect={noop}
				defaultMonth={month}
			/>
		</div>
	)
};
