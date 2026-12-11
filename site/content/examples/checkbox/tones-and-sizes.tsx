import { Checkbox } from '@woldui/react/components/ui/checkbox';
import { Label } from '@woldui/react/components/ui/label';

const sizes = ['sm', 'md', 'lg'] as const;

export default function CheckboxTonesAndSizes() {
	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center gap-4">
				{sizes.map((size) => (
					<div key={size} className="flex items-center gap-2">
						<Checkbox id={`checkbox-size-${size}`} size={size} defaultChecked />
						<Label htmlFor={`checkbox-size-${size}`}>{size}</Label>
					</div>
				))}
			</div>
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-2">
					<Checkbox id="checkbox-tone-success" tone="success" defaultChecked />
					<Label htmlFor="checkbox-tone-success">Success</Label>
				</div>
				<div className="flex items-center gap-2">
					<Checkbox id="checkbox-tone-danger" tone="danger" defaultChecked />
					<Label htmlFor="checkbox-tone-danger">Danger</Label>
				</div>
			</div>
		</div>
	);
}
