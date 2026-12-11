import { Label } from '@woldui/react/components/ui/label';
import { Slider } from '@woldui/react/components/ui/slider';

export default function SliderSizes() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<div key={size} className="flex flex-col gap-2">
					<Label id={`slider-size-${size}`}>{size}</Label>
					<Slider size={size} defaultValue={[40]} aria-labelledby={`slider-size-${size}`} />
				</div>
			))}
		</div>
	);
}
