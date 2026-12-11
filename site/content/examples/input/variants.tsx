import { Input } from '@woldui/react/components/ui/input';

const looks = ['flat', 'faded', 'bordered', 'underlined'] as const;

export default function InputVariants() {
	return (
		<div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
			{looks.map((variant) => (
				<Input
					key={variant}
					variant={variant}
					placeholder={`A ${variant} field`}
					aria-label={`${variant} input`}
				/>
			))}
		</div>
	);
}
