import { Badge } from '@woldui/react/components/ui/badge';

export default function BadgeSizes() {
	return (
		<div className="flex flex-wrap items-center gap-2">
			<Badge variant="flat" tone="primary" size="sm">
				Small
			</Badge>
			<Badge variant="flat" tone="primary" size="md">
				Medium
			</Badge>
			<Badge variant="flat" tone="primary" size="lg">
				Large
			</Badge>
			<Badge variant="flat" tone="secondary" size="md" radius="sm">
				Small radius
			</Badge>
		</div>
	);
}
