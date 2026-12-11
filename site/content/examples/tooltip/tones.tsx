import { Button } from '@woldui/react/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@woldui/react/components/ui/tooltip';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function TooltipTones() {
	return (
		<div className="flex flex-wrap gap-2">
			{tones.map((tone) => (
				<Tooltip key={tone}>
					<TooltipTrigger asChild>
						<Button variant="flat" tone={tone} size="sm" className="capitalize">
							{tone}
						</Button>
					</TooltipTrigger>
					<TooltipContent tone={tone}>A {tone} tooltip</TooltipContent>
				</Tooltip>
			))}
		</div>
	);
}
