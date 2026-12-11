import { InputOTP, InputOTPGroup, InputOTPSlot } from '@woldui/react/components/ui/input-otp';

const variants = ['flat', 'faded', 'bordered', 'underlined'] as const;

export default function InputOTPVariants() {
	return (
		<div className="flex flex-col items-start gap-6">
			{variants.map((variant) => (
				<InputOTP
					key={variant}
					maxLength={4}
					variant={variant}
					tone="primary"
					aria-label={`Code (${variant})`}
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
