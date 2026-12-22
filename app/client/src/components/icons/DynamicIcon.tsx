import { LucideProps } from "lucide-react";
import { DynamicIcon as Icon } from "lucide-react/dynamic";
import dynamicIconImports from "lucide-react/dynamicIconImports";

export type IconName = keyof typeof dynamicIconImports | "line";

interface DynamicIconProps extends Omit<LucideProps, "ref"> {
	name: IconName;
}

export const DynamicIcon = ({ name, ...props }: DynamicIconProps) =>
	name === "line" ? (
		<span
			className="bg-[#4B8B20] rounded-full w-0.75 h-3.75"
			aria-hidden="true"
		/>
	) : (
		<Icon name={name} {...props} />
	);
