import { Spinner } from '@woldui/react/components/ui/spinner';

export default function SpinnerVariants() {
	return (
		<div className="flex items-center gap-6">
			<Spinner size="md" tone="primary" variant="default" aria-label="Loading (default)" />
			<Spinner size="md" tone="primary" variant="simple" aria-label="Loading (simple)" />
			<Spinner size="md" tone="primary" variant="dots" aria-label="Loading (dots)" />
		</div>
	);
}
