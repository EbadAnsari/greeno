import { ChevronDown } from "lucide-react";
import {
	Children,
	isValidElement,
	PropsWithChildren,
	useId,
	useState,
} from "react";
import { twMerge } from "tailwind-merge";

export type AccordionVariant = "flat" | "bordered";
export type AccordionSize = "sm" | "md" | "lg";

export interface AccordionSlotProps extends PropsWithChildren {
	className?: string;
}

function Title({ children, className }: Readonly<AccordionSlotProps>) {
	if (className) {
		return <span className={className}>{children}</span>;
	}
	return <>{children}</>;
}

function Content({ children, className }: Readonly<AccordionSlotProps>) {
	if (className) {
		return <div className={className}>{children}</div>;
	}
	return <>{children}</>;
}

export interface AccordionProps extends PropsWithChildren {
	variant?: AccordionVariant;
	size?: AccordionSize;
	defaultOpen?: boolean;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	disabled?: boolean;
	className?: string;
}

const SIZE_STYLES: Record<
	AccordionSize,
	{
		borderedContainer: string;
		borderedTriggerRadius: { open: string; closed: string };
		trigger: Record<AccordionVariant, string>;
		content: Record<AccordionVariant, string>;
		icon: string;
	}
> = {
	sm: {
		borderedContainer: "rounded-xl",
		borderedTriggerRadius: {
			open: "rounded-t-xl rounded-b-none",
			closed: "rounded-xl",
		},
		trigger: {
			flat: "py-2.5 gap-2.5 text-xs",
			bordered: "px-3.5 py-2.5 gap-2.5 text-xs",
		},
		content: {
			flat: "pt-0.5 pb-2.5 text-xs",
			bordered: "px-3.5 pt-2 pb-3 text-xs rounded-b-xl",
		},
		icon: "w-4 h-4",
	},
	md: {
		borderedContainer: "rounded-2xl",
		borderedTriggerRadius: {
			open: "rounded-t-2xl rounded-b-none",
			closed: "rounded-2xl",
		},
		trigger: {
			flat: "py-3.5 gap-3 text-xs sm:text-sm",
			bordered: "px-4 py-3.5 gap-3 text-xs sm:text-sm",
		},
		content: {
			flat: "pt-1 pb-3.5 text-xs sm:text-sm",
			bordered: "px-4 pt-2.5 pb-4 text-xs sm:text-sm rounded-b-2xl",
		},
		icon: "w-4 h-4 sm:w-5 sm:h-5",
	},
	lg: {
		borderedContainer: "rounded-2xl",
		borderedTriggerRadius: {
			open: "rounded-t-2xl rounded-b-none",
			closed: "rounded-2xl",
		},
		trigger: {
			flat: "py-4 gap-4 text-sm sm:text-base",
			bordered: "p-4 sm:p-5 gap-4 text-sm sm:text-base",
		},
		content: {
			flat: "pt-1 pb-4 text-xs sm:text-sm",
			bordered:
				"px-4 sm:px-5 pt-2.5 pb-4 sm:pb-5 text-xs sm:text-sm rounded-b-2xl",
		},
		icon: "w-5 h-5",
	},
};

function Accordion({
	children,
	variant = "bordered",
	size = "md",
	defaultOpen = false,
	open,
	onOpenChange,
	disabled = false,
	className,
}: Readonly<AccordionProps>) {
	const [internalOpen, setInternalOpen] = useState(defaultOpen);
	const baseId = useId();
	const triggerId = `${baseId}-trigger`;
	const panelId = `${baseId}-panel`;

	const isControlled = open !== undefined;
	const isOpen = isControlled ? open : internalOpen;

	const elements = Children.toArray(children);

	const TitleElement = elements.find(
		(element) => isValidElement(element) && element.type === Title,
	);

	const ContentElement = elements.find(
		(element) => isValidElement(element) && element.type === Content,
	);

	function handleToggle() {
		if (disabled) return;
		const nextOpen = !isOpen;
		if (!isControlled) {
			setInternalOpen(nextOpen);
		}
		onOpenChange?.(nextOpen);
	}

	const sizeConfig = SIZE_STYLES[size];

	const containerStyles =
		variant === "bordered"
			? twMerge(
					"bg-white border shadow-xs transition-all duration-200 motion-reduce:transition-none",
					sizeConfig.borderedContainer,
					isOpen
						? "border-emerald-300 ring-1 ring-emerald-200/50"
						: twMerge(
								"border-gray-200/80",
								!disabled && "hover:border-gray-300",
							),
					disabled && "opacity-60",
				)
			: twMerge(
					"bg-transparent transition-colors duration-200 motion-reduce:transition-none",
					disabled && "opacity-60",
				);

	const triggerStyles = twMerge(
		"flex justify-between items-center w-full text-left font-bold text-gray-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40",
		variant === "bordered"
			? isOpen
				? sizeConfig.borderedTriggerRadius.open
				: sizeConfig.borderedTriggerRadius.closed
			: "rounded-lg",
		sizeConfig.trigger[variant],
		disabled
			? "cursor-not-allowed"
			: twMerge(
					"cursor-pointer",
					variant === "flat" && "hover:text-emerald-800",
				),
	);

	const contentStyles = twMerge(
		"font-medium text-gray-600 leading-relaxed",
		variant === "bordered" && "bg-emerald-50/20 border-t border-gray-100",
		sizeConfig.content[variant],
	);

	return (
		<div className={twMerge(containerStyles, className)}>
			<button
				id={triggerId}
				type="button"
				disabled={disabled}
				aria-expanded={isOpen}
				aria-controls={ContentElement ? panelId : undefined}
				onClick={handleToggle}
				className={triggerStyles}
			>
				<span className="flex-1 min-w-0">
					{TitleElement ?? "Title"}
				</span>

				<ChevronDown
					aria-hidden="true"
					className={twMerge(
						"shrink-0 transition-transform duration-200 motion-reduce:transition-none",
						sizeConfig.icon,
						isOpen ? "rotate-180 text-[#2e7d32]" : "text-gray-400",
					)}
				/>
			</button>

			{ContentElement && (
				<div
					id={panelId}
					role="region"
					aria-labelledby={triggerId}
					aria-hidden={!isOpen}
					className={twMerge(
						"grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none",
						isOpen
							? "grid-rows-[1fr] opacity-100 visible"
							: "grid-rows-[0fr] opacity-0 invisible",
					)}
				>
					<div className="min-h-0 overflow-hidden">
						<div className={contentStyles}>{ContentElement}</div>
					</div>
				</div>
			)}
		</div>
	);
}

Accordion.Title = Title;
Accordion.Content = Content;

export { Accordion };
export default Accordion;
