import { Button } from '@woldui/react/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@woldui/react/components/ui/dropdown-menu';

export default function DropdownMenuTones() {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="flat" tone="default">
					Actions
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-48">
				<DropdownMenuItem>Rename</DropdownMenuItem>
				<DropdownMenuItem tone="primary">Share</DropdownMenuItem>
				<DropdownMenuItem tone="success">Publish</DropdownMenuItem>
				<DropdownMenuItem tone="warning">Archive</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
