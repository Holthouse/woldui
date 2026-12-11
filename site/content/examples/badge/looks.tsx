import { Badge } from '@woldui/react/components/ui/badge';

const looks = ['solid', 'flat', 'bordered', 'faded', 'shadow', 'light', 'dot'] as const;
const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function BadgeLooks() {
	return (
		<div className="flex flex-col gap-3">
			{looks.map((variant) => (
				<div key={variant} className="flex flex-wrap items-center gap-2">
					{tones.map((tone) => (
						<Badge key={tone} variant={variant} tone={tone} className="capitalize">
							{tone}
						</Badge>
					))}
				</div>
			))}
		</div>
	);
}
