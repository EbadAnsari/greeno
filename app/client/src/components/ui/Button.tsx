import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Vomit } from "@shared/types";
import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

/**
 * Structured theme tokens per semantic variant.
 * Provides both "solid" (dark background) and "subtle" (light background / tinted) palettes
 * so any component (badges, pills, banners, modals, buttons) can use the same cohesive design tokens.
 */
export const VariantTokens = {
	primary: {
		solid: "bg-[#2e7d32] text-white hover:bg-[#256528]",
		subtle: "bg-emerald-50 text-emerald-800 border border-emerald-200/60 hover:bg-emerald-100",
		border: "border-[#2e7d32]",
		text: "text-[#2e7d32]",
	},
	success: {
		solid: "bg-emerald-600 hover:bg-emerald-700 text-white",
		subtle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60 hover:bg-emerald-100",
		border: "border-emerald-600",
		text: "text-emerald-600",
	},
	danger: {
		solid: "bg-rose-600 hover:bg-rose-700 text-white",
		subtle: "bg-rose-50 text-rose-700 border border-rose-200/60 hover:bg-rose-100",
		border: "border-rose-600",
		text: "text-rose-600",
	},
	warning: {
		solid: "bg-amber-500 hover:bg-amber-600 text-white",
		subtle: "bg-amber-50 text-amber-800 border border-amber-200/60 hover:bg-amber-100",
		border: "border-amber-500",
		text: "text-amber-600",
	},
	info: {
		solid: "bg-sky-600 hover:bg-sky-700 text-white",
		subtle: "bg-sky-50 text-sky-700 border border-sky-200/60 hover:bg-sky-100",
		border: "border-sky-600",
		text: "text-sky-600",
	},
	outline: {
		solid: "border border-border2 text-text2 hover:border-green hover:text-green bg-transparent",
		subtle: "border border-slate-200 text-slate-700 hover:bg-slate-50 bg-white",
		border: "border-border2",
		text: "text-text2",
	},
	ghost: {
		solid: "text-text3 hover:text-text2 hover:bg-black/5 dark:hover:bg-white/5",
		subtle: "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70",
		border: "border-transparent",
		text: "text-text3",
	},
} as const;

export type Variant = keyof typeof VariantTokens;

/** Flat button colors map for backward compatibility */
export const VariantColors: Record<Variant, string> = {
	primary: VariantTokens.primary.solid,
	outline: VariantTokens.outline.solid,
	ghost: VariantTokens.ghost.solid,
	danger: VariantTokens.danger.solid,
	success: VariantTokens.success.solid,
	warning: VariantTokens.warning.solid,
	info: VariantTokens.info.solid,
};

export const BUTTON_BASE_STYLES =
	"btn-press flex items-center overflow-hidden font-bold relative justify-center gap-2 rounded-xl w-full font-display font-semibold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-3 text-sm";

export type LoadingState = number | boolean;

interface ButtonProps extends Vomit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"prefix"
> {
	variant?: Variant;
	/** "solid" (default dark background) or "subtle" (light background with colored text/border) */
	tone?: "solid" | "subtle";
	loading?: LoadingState;
	loadingText?: string;
	prefix?: IconName;
	suffix?: IconName;
}

export function Button({
	children,
	variant = "primary",
	tone = "solid",
	className = "",
	disabled,
	loading = false,
	loadingText = "Loading",
	prefix,
	suffix,
	...props
}: ButtonProps) {
	const isLoading =
		(typeof loading === "boolean" && loading) ||
		typeof loading === "number";

	const variantStyle = VariantTokens[variant]?.[tone] || VariantColors[variant];

	return (
		<button
			className={twMerge(BUTTON_BASE_STYLES, variantStyle, className)}
			disabled={disabled || !!isLoading}
			{...props}
		>
			{isLoading ? (
				<>
					<div className="top-0 left-0 absolute bg-black opacity-30 h-full"></div>
					<span>{loadingText}</span>
					<span className="border-2 border-current border-t-transparent rounded-full w-4 h-4 animate-spin"></span>
				</>
			) : (
				<>
					{prefix && <DynamicIcon name={prefix} />}
					{children}
					{suffix && <DynamicIcon name={suffix} />}
				</>
			)}
		</button>
	);
}
