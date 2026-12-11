import { Avatar, AvatarFallback } from '@woldui/react/components/ui/avatar';

const tones = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

export default function AvatarTones() {
	return (
		<div className="flex items-center gap-4">
			{tones.map((tone) => (
				<Avatar key={tone} tone={tone} isBordered>
					<AvatarFallback>{tone.slice(0, 2).toUpperCase()}</AvatarFallback>
				</Avatar>
			))}
		</div>
	);
}
