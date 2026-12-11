import { Textarea } from '@woldui/react/components/ui/textarea';

const looks = ['flat', 'faded', 'bordered', 'underlined'] as const;

export default function TextareaVariants() {
	return (
		<div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
			{looks.map((variant) => (
				<Textarea
					key={variant}
					variant={variant}
					placeholder={`A ${variant} textarea`}
					aria-label={`${variant} textarea`}
				/>
			))}
		</div>
	);
}
