import { LucideProps } from "lucide-react";
import { DynamicIcon as Icon } from "lucide-react/dynamic";
import dynamicIconImports from "lucide-react/dynamicIconImports";

export type IconName = keyof typeof dynamicIconImports;

interface DynamicIconProps extends Omit<LucideProps, "ref"> {
	name: IconName;
}

export function DynamicIcon({ ...props }: DynamicIconProps) {
	return <Icon {...props} />;
}
