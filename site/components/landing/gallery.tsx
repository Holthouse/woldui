import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarGroup } from '@woldui/react/components/ui/avatar';
import { Badge } from '@woldui/react/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@woldui/react/components/ui/card';
import { Checkbox } from '@woldui/react/components/ui/checkbox';
import { Input } from '@woldui/react/components/ui/input';
import { Kbd, KbdGroup } from '@woldui/react/components/ui/kbd';
import { Label } from '@woldui/react/components/ui/label';
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink
} from '@woldui/react/components/ui/pagination';
import { Progress } from '@woldui/react/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@woldui/react/components/ui/radio-group';
import { Spinner } from '@woldui/react/components/ui/spinner';
import { Switch } from '@woldui/react/components/ui/switch';

/** One gallery tile: a live specimen, titled, linking to its docs page. */
function Tile({
	title,
	href,
	children
}: {
	title: string;
	href: string;
	children: React.ReactNode;
}) {
	return (
		<Card size="sm" className="w-full">
			<CardHeader className="flex flex-row items-center justify-between">
				<CardTitle>{title}</CardTitle>
				<Link
					href={href}
					className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				>
					Docs <ArrowUpRight className="size-3" aria-hidden />
					<span className="sr-only">for {title}</span>
				</Link>
			</CardHeader>
			<CardContent className="flex flex-1 flex-col justify-center gap-3">{children}</CardContent>
		</Card>
	);
}

const inputLooks = ['flat', 'faded', 'bordered', 'underlined'] as const;
const chipLooks = ['solid', 'flat', 'bordered', 'faded', 'shadow', 'dot'] as const;
const progressTones = ['primary', 'secondary', 'success', 'warning'] as const;
const team = [
	['AK', 'primary'],
	['LM', 'secondary'],
	['JS', 'success'],
	['RW', 'warning']
] as const;

/** A wall of live components, so the landing page shows the range, not just the hero cards. */
export function Gallery() {
	return (
		<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			<Tile title="Input" href="/docs/components/input/">
				{inputLooks.map((variant) => (
					<Input
						key={variant}
						variant={variant}
						size="sm"
						placeholder={variant}
						aria-label={`${variant} input`}
					/>
				))}
			</Tile>

			<Tile title="Badge" href="/docs/components/badge/">
				<div className="flex flex-wrap gap-2">
					{chipLooks.map((variant, i) => (
						<Badge
							key={variant}
							variant={variant}
							tone={progressTones[i % progressTones.length]}
							className="capitalize"
						>
							{variant}
						</Badge>
					))}
				</div>
			</Tile>

			<Tile title="Checkbox & Radio" href="/docs/components/checkbox/">
				<div className="flex items-center gap-2">
					<Checkbox id="gallery-check-a" tone="primary" defaultChecked />
					<Label htmlFor="gallery-check-a">Primary</Label>
				</div>
				<div className="flex items-center gap-2">
					<Checkbox id="gallery-check-b" tone="success" defaultChecked />
					<Label htmlFor="gallery-check-b">Success</Label>
				</div>
				<RadioGroup
					defaultValue="weekly"
					aria-label="Digest"
					tone="secondary"
					className="flex gap-4"
				>
					<div className="flex items-center gap-2">
						<RadioGroupItem value="daily" id="gallery-radio-daily" />
						<Label htmlFor="gallery-radio-daily">Daily</Label>
					</div>
					<div className="flex items-center gap-2">
						<RadioGroupItem value="weekly" id="gallery-radio-weekly" />
						<Label htmlFor="gallery-radio-weekly">Weekly</Label>
					</div>
				</RadioGroup>
			</Tile>

			<Tile title="Progress & Spinner" href="/docs/components/progress/">
				{progressTones.map((tone, i) => (
					<Progress
						key={tone}
						tone={tone}
						size="sm"
						value={35 + i * 18}
						aria-label={`${tone} progress`}
					/>
				))}
				<div className="flex items-center gap-5 pt-1">
					<Spinner size="sm" tone="primary" variant="default" aria-label="Loading" />
					<Spinner size="sm" tone="secondary" variant="simple" aria-label="Loading" />
					<Spinner size="sm" tone="success" variant="dots" aria-label="Loading" />
				</div>
			</Tile>

			<Tile title="Pagination" href="/docs/components/pagination/">
				<Pagination aria-label="Gallery pagination">
					<PaginationContent>
						{[1, 2, 3, 4].map((page) => (
							<PaginationItem key={page}>
								<PaginationLink href="#gallery" isActive={page === 2}>
									{page}
								</PaginationLink>
							</PaginationItem>
						))}
					</PaginationContent>
				</Pagination>
			</Tile>

			<Tile title="Avatar" href="/docs/components/avatar/">
				<AvatarGroup>
					{team.map(([initials, tone]) => (
						<Avatar key={initials} tone={tone} isBordered>
							<AvatarFallback>{initials}</AvatarFallback>
						</Avatar>
					))}
				</AvatarGroup>
			</Tile>

			<Tile title="Switch" href="/docs/components/switch/">
				{(['primary', 'success', 'danger'] as const).map((tone) => (
					<div key={tone} className="flex items-center justify-between gap-3">
						<Label htmlFor={`gallery-switch-${tone}`} className="capitalize">
							{tone}
						</Label>
						<Switch id={`gallery-switch-${tone}`} tone={tone} size="sm" defaultChecked />
					</div>
				))}
			</Tile>

			<Tile title="Kbd" href="/docs/components/kbd/">
				<p className="text-sm text-muted-foreground">
					Press{' '}
					<KbdGroup>
						<Kbd>Ctrl</Kbd>
						<Kbd>K</Kbd>
					</KbdGroup>{' '}
					to search the docs.
				</p>
				<p className="text-sm text-muted-foreground">
					<Kbd>Esc</Kbd> closes any overlay.
				</p>
			</Tile>
		</div>
	);
}
