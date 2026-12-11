import { NativeSelect, NativeSelectOption } from '@woldui/react/components/ui/native-select';

const variants = ['flat', 'faded', 'bordered', 'underlined'] as const;

export default function NativeSelectVariants() {
	return (
		<div className="grid grid-cols-2 gap-3">
			{variants.map((variant) => (
				<NativeSelect key={variant} variant={variant} aria-label={`Sort order, ${variant}`}>
					<NativeSelectOption value="newest">Newest</NativeSelectOption>
					<NativeSelectOption value="oldest">Oldest</NativeSelectOption>
				</NativeSelect>
			))}
		</div>
	);
}
