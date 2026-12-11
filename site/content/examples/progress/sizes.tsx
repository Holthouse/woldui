import { Progress } from '@woldui/react/components/ui/progress';

export default function ProgressSizes() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-4">
			<Progress size="sm" value={60} aria-label="Small progress" />
			<Progress size="md" value={60} aria-label="Medium progress" />
			<Progress size="lg" value={60} aria-label="Large progress" />
		</div>
	);
}
