import { Input } from '@woldui/react/components/ui/input';

export default function InputSizes() {
	return (
		<div className="flex w-full max-w-xs flex-col gap-3">
			<Input size="sm" placeholder="Small, 32px" aria-label="Small input" />
			<Input placeholder="Default, 40px" aria-label="Default input" />
			<Input size="lg" placeholder="Large, 48px" aria-label="Large input" />
		</div>
	);
}
