import { Pin } from 'lucide-react';
import { Marker, MarkerContent, MarkerIcon } from '@woldui/react/components/ui/marker';

export default function MarkerVariants() {
	return (
		<div className="flex w-full max-w-sm flex-col items-start gap-4">
			<Marker tone="success">
				<MarkerIcon>
					<Pin />
				</MarkerIcon>
				<MarkerContent>Pinned by Jonas</MarkerContent>
			</Marker>
			<Marker size="md" tone="warning">
				<MarkerContent>Release freeze</MarkerContent>
			</Marker>
			<div className="w-full">
				<Marker variant="separator">
					<MarkerContent>Today</MarkerContent>
				</Marker>
			</div>
			<div className="w-full">
				<Marker variant="border">
					<MarkerContent>Earlier</MarkerContent>
				</Marker>
			</div>
		</div>
	);
}
