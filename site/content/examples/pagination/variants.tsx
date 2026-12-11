import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink
} from '@woldui/react/components/ui/pagination';

const looks = [
	['flat', 'primary'],
	['light', 'secondary'],
	['bordered', 'success'],
	['faded', 'danger']
] as const;

export default function PaginationVariants() {
	return (
		<div className="flex flex-col gap-4">
			{looks.map(([variant, tone]) => (
				<Pagination key={variant} aria-label={`${variant} pagination`}>
					<PaginationContent>
						{[1, 2, 3, 4].map((page) => (
							<PaginationItem key={page}>
								<PaginationLink href="#" variant={variant} tone={tone} isActive={page === 2}>
									{page}
								</PaginationLink>
							</PaginationItem>
						))}
					</PaginationContent>
				</Pagination>
			))}
		</div>
	);
}
