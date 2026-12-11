import { Label } from '@woldui/react/components/ui/label';
import { Slider } from '@woldui/react/components/ui/slider';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function SliderTones() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-6">
			{tones.map((tone) => (
				<div key={tone} className="flex flex-col gap-2">
					<Label id={`slider-tone-${tone}`}>{tone}</Label>
					<Slider tone={tone} defaultValue={[60]} aria-labelledby={`slider-tone-${tone}`} />
				</div>
			))}
		</div>
	);
}
