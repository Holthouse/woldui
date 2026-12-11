import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@woldui/react/components/ui/select';

const variants = ['flat', 'faded', 'bordered', 'underlined'] as const;

export default function SelectVariants() {
	return (
		<div className="grid grid-cols-2 gap-3">
			{variants.map((variant) => (
				<Select key={variant} defaultValue="week">
					<SelectTrigger variant={variant} aria-label={`Period, ${variant}`} className="w-40">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="day">Today</SelectItem>
						<SelectItem value="week">This week</SelectItem>
						<SelectItem value="month">This month</SelectItem>
					</SelectContent>
				</Select>
			))}
		</div>
	);
}
