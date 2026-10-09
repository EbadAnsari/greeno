import { icons, LucideProps } from "lucide-react";

export type IconName = keyof typeof icons;

interface DynamicIconProps extends LucideProps {
	iconName: IconName;
}

export function DynamicIcon({ iconName, ...props }: DynamicIconProps) {
	const Icon = icons[iconName];
	return <Icon {...props} />;
}
