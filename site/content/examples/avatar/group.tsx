import {
	Avatar,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount
} from '@woldui/react/components/ui/avatar';

const members = [
	{ initials: 'ML', tone: 'primary' },
	{ initials: 'JO', tone: 'secondary' },
	{ initials: 'SR', tone: 'success' }
] as const;

export default function AvatarGroupExample() {
	return (
		<AvatarGroup role="group" aria-label="Project members: 3 shown, 4 more">
			{members.map((member) => (
				<Avatar key={member.initials} tone={member.tone}>
					<AvatarFallback>{member.initials}</AvatarFallback>
				</Avatar>
			))}
			<AvatarGroupCount>+4</AvatarGroupCount>
		</AvatarGroup>
	);
}
