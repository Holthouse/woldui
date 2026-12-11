import { Label } from '@woldui/react/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@woldui/react/components/ui/radio-group';

const tones = ['primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function RadioGroupTones() {
	return (
		<div className="flex flex-col gap-4">
			{tones.map((tone) => (
				<RadioGroup
					key={tone}
					defaultValue="on"
					tone={tone}
					aria-label={`${tone} choice`}
					className="flex gap-4"
				>
					<div className="flex items-center gap-2">
						<RadioGroupItem value="on" id={`radio-${tone}-on`} />
						<Label htmlFor={`radio-${tone}-on`} className="capitalize">
							{tone}
						</Label>
					</div>
					<div className="flex items-center gap-2">
						<RadioGroupItem value="off" id={`radio-${tone}-off`} />
						<Label htmlFor={`radio-${tone}-off`}>Off</Label>
					</div>
				</RadioGroup>
			))}
		</div>
	);
}
