import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator
} from '@woldui/react/components/ui/breadcrumb';

const looks = [
	['light', 'sm'],
	['solid', 'md'],
	['bordered', 'lg']
] as const;

export default function BreadcrumbVariants() {
	return (
		<div className="flex flex-col items-start gap-4">
			{looks.map(([variant, size]) => (
				<Breadcrumb key={variant} aria-label={`${variant} breadcrumb`}>
					<BreadcrumbList variant={variant} size={size}>
						<BreadcrumbItem>
							<BreadcrumbLink href="#">Projects</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink href="#">Website</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>
								{variant}, {size}
							</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>
			))}
		</div>
	);
}
