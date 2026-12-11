import { Spinner } from '@woldui/react/components/ui/spinner';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function SpinnerTones() {
	return (
		<div className="flex flex-wrap items-center gap-6">
			{tones.map((tone) => (
				<Spinner key={tone} size="md" tone={tone} aria-label={`Loading (${tone})`} />
			))}
		</div>
	);
}
