import { Bold } from 'lucide-react';
import { Toggle } from '@woldui/react/components/ui/toggle';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function ToggleTones() {
	return (
		<div className="flex flex-wrap gap-2">
			{tones.map((tone) => (
				<Toggle key={tone} variant="flat" tone={tone} defaultPressed aria-label={`Bold, ${tone}`}>
					<Bold aria-hidden />
				</Toggle>
			))}
		</div>
	);
}
