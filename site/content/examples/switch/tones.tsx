import { Label } from '@woldui/react/components/ui/label';
import { Switch } from '@woldui/react/components/ui/switch';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function SwitchTones() {
	return (
		<div className="flex flex-wrap gap-6">
			{tones.map((tone) => (
				<div key={tone} className="flex items-center gap-2">
					<Switch id={`switch-tone-${tone}`} tone={tone} defaultChecked />
					<Label htmlFor={`switch-tone-${tone}`} className="capitalize">
						{tone}
					</Label>
				</div>
			))}
		</div>
	);
}
