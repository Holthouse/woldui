import { InputOTP, InputOTPGroup, InputOTPSlot } from '@woldui/react/components/ui/input-otp';

const sizes = ['sm', 'md', 'lg'] as const;

export default function InputOTPSizes() {
	return (
		<div className="flex flex-col items-start gap-6">
			{sizes.map((size) => (
				<InputOTP
					key={size}
					maxLength={4}
					size={size}
					variant="bordered"
					tone="primary"
					aria-label={`Code (${size})`}
				>
					<InputOTPGroup>
						{[0, 1, 2, 3].map((index) => (
							<InputOTPSlot key={index} index={index} />
						))}
					</InputOTPGroup>
				</InputOTP>
			))}
		</div>
	);
}
