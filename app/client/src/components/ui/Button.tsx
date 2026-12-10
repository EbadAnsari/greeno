import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Vomit } from "@shared/types";
import { ButtonHTMLAttributes, MouseEvent, Ref } from "react";
import { useNavigate } from "react-router-dom";
import { twMerge } from "tailwind-merge";

/**
 * Structured theme tokens per semantic variant.
 * Matches the application's light-surface design language:
 * - "subtle" (default): light tinted background, prominent contrasting border,
 *   and deeper matching text that stands out clearly above the border.
 * - "solid": high-emphasis filled background for primary CTAs when explicitly requested.
 */
export const VariantTokens = {
	primary: {
		subtle: "bg-[#2e7d32]/12 border border-[#2e7d32]/50 text-[#1b5e20] hover:bg-[#2e7d32]/18 hover:border-[#2e7d32]/75 hover:text-[#124116] active:bg-[#2e7d32]/25 active:border-[#2e7d32] shadow-2xs focus-visible:ring-[#2e7d32]/35",
		solid: "bg-[#2e7d32] border border-[#1b5e20] text-white hover:bg-[#256528] hover:border-[#144718] active:bg-[#1e5220] shadow-xs focus-visible:ring-[#2e7d32]/35",
		border: "border-[#2e7d32]/50",
		text: "text-[#1b5e20]",
	},
	secondary: {
		subtle: "bg-slate-50 border border-slate-300 text-slate-800 hover:bg-slate-100 hover:border-slate-400 hover:text-slate-950 active:bg-slate-200/70 active:border-slate-500 focus-visible:ring-slate-400/40",
		solid: "bg-slate-800 border border-slate-950 text-white hover:bg-slate-900 active:bg-slate-950 shadow-xs focus-visible:ring-slate-600/35",
		border: "border-slate-300",
		text: "text-slate-800",
	},
	outline: {
		subtle: "bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 hover:border-slate-400 hover:text-slate-950 active:bg-slate-100 active:border-slate-500 shadow-2xs focus-visible:ring-slate-400/40",
		solid: "bg-white border border-slate-400 text-slate-900 hover:bg-slate-100 hover:border-slate-500 active:bg-slate-200/70 shadow-xs focus-visible:ring-slate-500/40",
		border: "border-slate-300",
		text: "text-slate-800",
	},
	ghost: {
		subtle: "bg-transparent border border-transparent text-slate-700 hover:bg-slate-100/80 hover:border-slate-200 hover:text-slate-950 active:bg-slate-200/70 focus-visible:ring-slate-400/35",
		solid: "bg-slate-100/80 border border-slate-200 text-slate-800 hover:bg-slate-200/80 hover:border-slate-300 hover:text-slate-950 active:bg-slate-200 focus-visible:ring-slate-400/35",
		border: "border-transparent",
		text: "text-slate-700",
	},
	success: {
		subtle: "bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 hover:border-emerald-400 hover:text-emerald-950 active:bg-emerald-200/70 active:border-emerald-500 focus-visible:ring-emerald-500/35",
		solid: "bg-emerald-600 border border-emerald-700 text-white hover:bg-emerald-700 hover:border-emerald-800 active:bg-emerald-800 shadow-xs focus-visible:ring-emerald-500/35",
		border: "border-emerald-300",
		text: "text-emerald-800",
	},
	danger: {
		subtle: "bg-rose-50 border border-rose-300 text-rose-800 hover:bg-rose-100 hover:border-rose-400 hover:text-rose-950 active:bg-rose-200/70 active:border-rose-500 focus-visible:ring-rose-500/35",
		solid: "bg-rose-600 border border-rose-700 text-white hover:bg-rose-700 hover:border-rose-800 active:bg-rose-800 shadow-xs focus-visible:ring-rose-500/35",
		border: "border-rose-300",
		text: "text-rose-800",
	},
	warning: {
		subtle: "bg-amber-50 border border-amber-300 text-amber-800 hover:bg-amber-100 hover:border-amber-400 hover:text-amber-950 active:bg-amber-200/70 active:border-amber-500 focus-visible:ring-amber-500/35",
		solid: "bg-amber-500 border border-amber-600 text-white hover:bg-amber-600 hover:border-amber-700 active:bg-amber-700 shadow-xs focus-visible:ring-amber-500/35",
		border: "border-amber-300",
		text: "text-amber-800",
	},
	info: {
		subtle: "bg-sky-50 border border-sky-300 text-sky-800 hover:bg-sky-100 hover:border-sky-400 hover:text-sky-950 active:bg-sky-200/70 active:border-sky-500 focus-visible:ring-sky-500/35",
		solid: "bg-sky-600 border border-sky-700 text-white hover:bg-sky-700 hover:border-sky-800 active:bg-sky-800 shadow-xs focus-visible:ring-sky-500/35",
		border: "border-sky-300",
		text: "text-sky-800",
	},
} as const;

export type Variant = keyof typeof VariantTokens;
export type Tone = "subtle" | "solid";

/** Flat button colors map for backward compatibility */
export const VariantColors: Record<Variant, string> = {
	primary: VariantTokens.primary.subtle,
	secondary: VariantTokens.secondary.subtle,
	outline: VariantTokens.outline.subtle,
	ghost: VariantTokens.ghost.subtle,
	danger: VariantTokens.danger.subtle,
	success: VariantTokens.success.subtle,
	warning: VariantTokens.warning.subtle,
	info: VariantTokens.info.subtle,
};

/**
 * Size scale tokens governing spacing, typography, radius, icon size, and spinner dimensions.
 */
export const SizeTokens = {
	xs: {
		classes: "px-2.5 py-1 text-xs leading-4 gap-1 rounded-lg",
		iconOnlyClasses: "p-1 text-xs leading-4 rounded-lg",
		iconSize: 13,
		spinner: "w-3 h-3 border-[1.5px]",
	},
	sm: {
		classes: "px-3 py-1.5 text-xs leading-4 gap-1.5 rounded-lg",
		iconOnlyClasses: "p-1.5 text-xs leading-4 rounded-lg",
		iconSize: 14,
		spinner: "w-3.5 h-3.5 border-[1.5px]",
	},
	md: {
		classes: "px-4 py-2 text-sm leading-5 gap-2 rounded-xl",
		iconOnlyClasses: "p-2 text-sm leading-5 rounded-xl",
		iconSize: 16,
		spinner: "w-4 h-4 border-2",
	},
	lg: {
		classes: "px-5 py-2.5 text-base leading-6 gap-2 rounded-xl",
		iconOnlyClasses: "p-2.5 text-base leading-6 rounded-xl",
		iconSize: 18,
		spinner: "w-4.5 h-4.5 border-2",
	},
	xl: {
		classes: "px-6 py-3.5 text-lg leading-7 gap-2.5 rounded-2xl",
		iconOnlyClasses: "p-3 text-lg leading-7 rounded-2xl",
		iconSize: 20,
		spinner: "w-5 h-5 border-2",
	},
} as const;

export type ButtonSize = keyof typeof SizeTokens;

export const BUTTON_BASE_STYLES =
	"relative inline-flex items-center justify-center overflow-hidden font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-pointer select-none";

export type LoadingState = number | boolean;

export interface ButtonProps extends Vomit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"prefix"
> {
	variant?: Variant;
	/**
	 * Defaults to "solid" for the "primary" variant and "subtle" (light bg + prominent border/text)
	 * for all other semantic variants.
	 */
	tone?: Tone;
	size?: ButtonSize;
	fullWidth?: boolean;
	iconOnly?: boolean;
	loading?: LoadingState;
	loadingText?: string;
	prefix?: IconName;
	suffix?: IconName;
	prefixClassName?: string;
	suffixClassName?: string;
	to?: string;
	ref?: Ref<HTMLButtonElement>;
}

export function Button({
	children,
	variant = "primary",
	tone,
	size = "md",
	fullWidth = false,
	iconOnly,
	className = "",
	disabled,
	loading = false,
	loadingText = "Loading",
	prefix,
	suffix,
	prefixClassName,
	suffixClassName,
	to,
	onClick,
	ref,
	...props
}: ButtonProps) {
	const isLoading =
		(typeof loading === "boolean" && loading) ||
		typeof loading === "number";

	const resolvedTone: Tone =
		tone ?? (variant === "primary" ? "solid" : "subtle");
	const variantStyle =
		VariantTokens[variant]?.[resolvedTone] ?? VariantColors[variant];
	const sizeToken = SizeTokens[size] ?? SizeTokens.md;
	const isIconOnly =
		iconOnly ?? (!children && Boolean(prefix || suffix) && !isLoading);

	const navigate = useNavigate();

	function handleClick(e: MouseEvent<HTMLButtonElement>) {
		if (to) navigate(to);
		onClick?.(e);
	}

	const progressWidth =
		typeof loading === "number"
			? `${Math.min(100, Math.max(0, loading))}%`
			: undefined;

	return (
		<button
			ref={ref}
			onClick={handleClick}
			className={twMerge(
				BUTTON_BASE_STYLES,
				isIconOnly ? sizeToken.iconOnlyClasses : sizeToken.classes,
				variantStyle,
				fullWidth && "w-full",
				className,
			)}
			disabled={disabled || isLoading}
			{...props}
		>
			{isLoading ? (
				<>
					{progressWidth && (
						<div
							className="top-0 left-0 absolute bg-current opacity-15 h-full transition-all duration-200"
							style={{ width: progressWidth }}
						/>
					)}
					{loadingText && <span>{loadingText}</span>}
					<span
						className={twMerge(
							"border-current border-t-transparent rounded-full animate-spin shrink-0",
							sizeToken.spinner,
						)}
					/>
				</>
			) : (
				<>
					{prefix && (
						<DynamicIcon
							name={prefix}
							size={sizeToken.iconSize}
							className={twMerge("shrink-0", prefixClassName)}
						/>
					)}
					{children}
					{suffix && (
						<DynamicIcon
							name={suffix}
							size={sizeToken.iconSize}
							className={twMerge("shrink-0", suffixClassName)}
						/>
					)}
				</>
			)}
		</button>
	);
}
