import { Progress } from '@woldui/react/components/ui/progress';

export default function ProgressIndeterminate() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-2">
			<p className="text-sm">Finding matching records…</p>
			<Progress tone="secondary" aria-label="Finding matching records" />
		</div>
	);
}
