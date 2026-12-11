import { Info } from 'lucide-react';
import { Marker, MarkerContent, MarkerIcon } from '@woldui/react/components/ui/marker';

export default function MarkerUsage() {
	return (
		<Marker tone="primary">
			<MarkerIcon>
				<Info />
			</MarkerIcon>
			<MarkerContent>
				Maya added you to <a href="#usage">Website redesign</a>
			</MarkerContent>
		</Marker>
	);
}
