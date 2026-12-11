import { Progress } from '@woldui/react/components/ui/progress';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function ProgressTones() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-4">
			{tones.map((tone) => (
				<Progress key={tone} tone={tone} value={60} aria-label={`${tone} progress`} />
			))}
		</div>
	);
}
