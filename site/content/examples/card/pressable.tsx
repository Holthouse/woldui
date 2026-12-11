'use client';

import * as React from 'react';
import { Card } from '@woldui/react/components/ui/card';

export default function CardPressable() {
	const [presses, setPresses] = React.useState(0);
	return (
		// isPressable only styles the card. asChild makes it a real <button>, so it takes
		// focus and responds to Enter and Space. A button may hold only phrasing content,
		// hence spans rather than CardHeader's divs.
		<Card
			asChild
			isPressable
			isHoverable
			className="w-full max-w-xs text-start"
			onClick={() => setPresses((n) => n + 1)}
		>
			<button type="button">
				<span className="flex flex-col gap-1 px-5">
					<span className="font-semibold">Weekly report</span>
					<span className="text-muted-foreground">
						Pressed {presses} times. Try Tab, then Enter.
					</span>
				</span>
			</button>
		</Card>
	);
}
