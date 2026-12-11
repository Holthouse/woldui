import { Bubble, BubbleContent, BubbleGroup } from '@woldui/react/components/ui/bubble';

const variants = ['solid', 'flat', 'faded', 'bordered', 'light', 'shadow'] as const;

const tones = ['primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function BubbleVariants() {
	return (
		<BubbleGroup className="w-full max-w-sm">
			{variants.map((variant) => (
				<Bubble key={variant} variant={variant}>
					<BubbleContent className="capitalize">{variant}</BubbleContent>
				</Bubble>
			))}
			{tones.map((tone) => (
				<Bubble key={tone} variant="flat" tone={tone}>
					<BubbleContent className="capitalize">{tone}</BubbleContent>
				</Bubble>
			))}
		</BubbleGroup>
	);
}
