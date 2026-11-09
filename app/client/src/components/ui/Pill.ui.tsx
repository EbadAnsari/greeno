import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Vomit } from "@shared/types";
import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export type PillVariant =
	| "primary"
	| "outline"
	| "ghost"
	| "danger"
	| "success"
	| "warning"
	| "info"
	| "neutral";

export type PillSize = "sm" | "md" | "lg";

export interface PillProps extends Vomit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"prefix"
> {
	variant?: PillVariant;
	size?: PillSize;
	isActive?: boolean;
	prefix?: IconName;
	suffix?: IconName;
	count?: number | string;
}

export default function Pill({
	children,
	variant = "neutral",
	size = "md",
	isActive = false,
	className = "",
	disabled,
	prefix,
	suffix,
	count,
	...props
}: PillProps) {
	const base =
		"inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed";

	const sizes: Record<PillSize, string> = {
		sm: "px-2.5 py-0.5 text-xs",
		md: "px-3.5 py-1 text-xs",
		lg: "px-4 py-1.5 text-sm",
	};

	const variants: Record<PillVariant, { idle: string; active: string }> = {
		primary: {
			idle: "bg-green/10 text-green hover:bg-green/20 ring-1 ring-green/30",
			active: "bg-green text-black font-semibold shadow-xs ring-1 ring-green",
		},
		outline: {
			idle: "border border-border2 text-text2 hover:border-green hover:text-green bg-transparent",
			active: "border-green text-green bg-green/10 font-semibold ring-1 ring-green/20",
		},
		ghost: {
			idle: "text-text3 hover:text-text2 hover:bg-black/5 dark:hover:bg-white/5",
			active: "text-text1 bg-black/10 dark:bg-white/10 font-semibold",
		},
		danger: {
			idle: "bg-red/10 text-red hover:bg-red/20 ring-1 ring-red/30",
			active: "bg-red text-white font-semibold shadow-xs ring-1 ring-red",
		},
		success: {
			idle: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15",
			active: "bg-emerald-600 text-white font-semibold shadow-xs ring-1 ring-emerald-600",
		},
		warning: {
			idle: "bg-amber-50 text-amber-700 hover:bg-amber-100/80 ring-1 ring-amber-600/15",
			active: "bg-amber-600 text-white font-semibold shadow-xs ring-1 ring-amber-600",
		},
		info: {
			idle: "bg-blue-50 text-blue-700 hover:bg-blue-100/80 ring-1 ring-blue-600/15",
			active: "bg-blue-600 text-white font-semibold shadow-xs ring-1 ring-blue-600",
		},
		neutral: {
			idle: "bg-white text-slate-600 hover:bg-slate-50 ring-1 ring-slate-200/70",
			active: "bg-slate-900 text-white font-semibold shadow-xs ring-1 ring-slate-900",
		},
	};

	const currentStyle = isActive
		? variants[variant].active
		: variants[variant].idle;

	return (
		<button
			type="button"
			className={twMerge(base, sizes[size], currentStyle, className)}
			disabled={disabled}
			{...props}
		>
			{prefix && <DynamicIcon name={prefix} />}
			{children}
			{count !== undefined && (
				<span
					className={twMerge(
						"px-1.5 py-0.2 rounded-full font-bold text-[10px] leading-tight",
						isActive
							? "bg-white/20 text-current"
							: "bg-black/5 dark:bg-white/10 text-current",
					)}
				>
					{count}
				</span>
			)}
			{suffix && <DynamicIcon name={suffix} />}
		</button>
	);
}
