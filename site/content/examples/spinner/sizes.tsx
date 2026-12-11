import { Spinner } from '@woldui/react/components/ui/spinner';

export default function SpinnerSizes() {
	return (
		<div className="flex items-center gap-6">
			<Spinner size="sm" tone="primary" aria-label="Loading (small)" />
			<Spinner size="md" tone="primary" aria-label="Loading (medium)" />
			<Spinner size="lg" tone="primary" aria-label="Loading (large)" />
		</div>
	);
}
