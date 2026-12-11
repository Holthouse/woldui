import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@woldui/react/components/ui/accordion';

const looks = ['light', 'shadow', 'bordered', 'splitted'] as const;

export default function AccordionVariants() {
	return (
		<div className="grid w-full gap-6 md:grid-cols-2">
			{looks.map((variant) => (
				<Accordion key={variant} type="single" collapsible variant={variant} className="w-full">
					<AccordionItem value="what">
						<AccordionTrigger>{variant}: what is it?</AccordionTrigger>
						<AccordionContent>The {variant} look, from HeroUI&apos;s Accordion.</AccordionContent>
					</AccordionItem>
					<AccordionItem value="when">
						<AccordionTrigger>When to use it</AccordionTrigger>
						<AccordionContent>Pick the look that suits the surface it sits on.</AccordionContent>
					</AccordionItem>
				</Accordion>
			))}
		</div>
	);
}
