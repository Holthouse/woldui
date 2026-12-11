import { Card, CardContent, CardHeader, CardTitle } from '@woldui/react/components/ui/card';

const shadows = ['none', 'sm', 'md', 'lg'] as const;

export default function CardShadows() {
	return (
		<div className="grid w-full gap-4 sm:grid-cols-4">
			{shadows.map((shadow) => (
				<Card key={shadow} size="sm" shadow={shadow}>
					<CardHeader>
						<CardTitle>shadow=&quot;{shadow}&quot;</CardTitle>
					</CardHeader>
					<CardContent className="text-muted-foreground">Elevation {shadow}.</CardContent>
				</Card>
			))}
		</div>
	);
}
