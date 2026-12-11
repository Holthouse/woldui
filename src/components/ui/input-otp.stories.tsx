/**
 * Input OTP stories (docs/guidelines.md#testing).
 *
 * Every look and tone, the sizes, the invalid and disabled states. Each field is named
 * through aria-label, since the one real input behind the slots is what axe checks.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './input-otp';

/* A controlled value: passing both value and defaultValue makes input-otp warn. */
const noop = () => {};

const meta = {
	title: 'Components/Input OTP',
	component: InputOTP,
	// `children` is required by the type but every story supplies its own slots.
	args: { maxLength: 6, value: '123', onChange: noop, 'aria-label': 'Verification code', children: null }
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

function Six() {
	return (
		<>
			<InputOTPGroup>
				<InputOTPSlot index={0} />
				<InputOTPSlot index={1} />
				<InputOTPSlot index={2} />
			</InputOTPGroup>
			<InputOTPSeparator />
			<InputOTPGroup>
				<InputOTPSlot index={3} />
				<InputOTPSlot index={4} />
				<InputOTPSlot index={5} />
			</InputOTPGroup>
		</>
	);
}

export const Default: Story = {
	render: () => (
		<InputOTP maxLength={6} value="123" onChange={noop} aria-label="Verification code">
			<Six />
		</InputOTP>
	)
};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['flat', 'faded', 'bordered', 'underlined'] as const).map((variant) => (
				<InputOTP
					key={variant}
					maxLength={4}
					value="12" onChange={noop}
					variant={variant}
					tone="primary"
					aria-label={`Code (${variant})`}
				>
					<InputOTPGroup>
						{[0, 1, 2, 3].map((i) => (
							<InputOTPSlot key={i} index={i} />
						))}
					</InputOTPGroup>
				</InputOTP>
			))}
		</div>
	)
};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map((tone) => (
				<InputOTP
					key={tone}
					maxLength={4}
					value="12" onChange={noop}
					variant="faded"
					tone={tone}
					aria-label={`Code (${tone})`}
				>
					<InputOTPGroup>
						{[0, 1, 2, 3].map((i) => (
							<InputOTPSlot key={i} index={i} />
						))}
					</InputOTPGroup>
				</InputOTP>
			))}
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<InputOTP key={size} maxLength={4} value="12" onChange={noop} size={size} aria-label={`Code (${size})`}>
					<InputOTPGroup>
						{[0, 1, 2, 3].map((i) => (
							<InputOTPSlot key={i} index={i} />
						))}
					</InputOTPGroup>
				</InputOTP>
			))}
		</div>
	)
};

export const Invalid: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			{(['flat', 'bordered'] as const).map((variant) => (
				<InputOTP
					key={variant}
					maxLength={4}
					value="1234" onChange={noop}
					variant={variant}
					tone="danger"
					aria-invalid
					aria-label={`Code, incorrect (${variant})`}
				>
					<InputOTPGroup>
						{[0, 1, 2, 3].map((i) => (
							<InputOTPSlot key={i} index={i} />
						))}
					</InputOTPGroup>
				</InputOTP>
			))}
		</div>
	)
};

export const Disabled: Story = {
	render: () => (
		<InputOTP maxLength={6} value="123" onChange={noop} disabled aria-label="Verification code (disabled)">
			<Six />
		</InputOTP>
	)
};
