import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Vomit } from "@shared/types";
import { ButtonHTMLAttributes } from "react";
import { useNavigate } from "react-router-dom";
import { twMerge } from "tailwind-merge";

/**
 * Structured theme tokens per semantic variant.
 * Provides both "solid" (dark background) and "subtle" (light background / tinted) palettes
 * so any component (badges, pills, banners, modals, buttons) can use the same cohesive design tokens.
 */
export const VariantTokens = {
	primary: {
		solid: "bg-[#2e7d32] text-white hover:bg-[#256528] active:bg-[#1e5220] shadow-xs",
		subtle: "bg-emerald-50 text-emerald-800 border border-emerald-200/70 hover:bg-emerald-100/80",
		border: "border-[#2e7d32]",
		text: "text-[#2e7d32]",
	},
	secondary: {
		solid: "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200/80 active:bg-slate-300/80 shadow-xs",
		subtle: "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60",
		border: "border-slate-300",
		text: "text-slate-800",
	},
	outline: {
		solid: "border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400 active:bg-slate-100 shadow-2xs",
		subtle: "border border-slate-200 text-slate-600 bg-transparent hover:bg-slate-100/70 hover:text-slate-900 active:bg-slate-200/60",
		border: "border-slate-300",
		text: "text-slate-700",
	},
	ghost: {
		solid: "text-slate-700 hover:text-slate-900 hover:bg-slate-100 bg-transparent active:bg-slate-200",
		subtle: "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 active:bg-slate-200/60",
		border: "border-transparent",
		text: "text-slate-600",
	},
	success: {
		solid: "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-xs",
		subtle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60 hover:bg-emerald-100",
		border: "border-emerald-600",
		text: "text-emerald-600",
	},
	danger: {
		solid: "bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white shadow-xs",
		subtle: "bg-rose-50 text-rose-700 border border-rose-200/60 hover:bg-rose-100",
		border: "border-rose-600",
		text: "text-rose-600",
	},
	warning: {
		solid: "bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white shadow-xs",
		subtle: "bg-amber-50 text-amber-800 border border-amber-200/60 hover:bg-amber-100",
		border: "border-amber-500",
		text: "text-amber-600",
	},
	info: {
		solid: "bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white shadow-xs",
		subtle: "bg-sky-50 text-sky-700 border border-sky-200/60 hover:bg-sky-100",
		border: "border-sky-600",
		text: "text-sky-600",
	},
} as const;

export type Variant = keyof typeof VariantTokens;

/** Flat button colors map for backward compatibility */
export const VariantColors: Record<Variant, string> = {
	primary: VariantTokens.primary.solid,
	secondary: VariantTokens.secondary.solid,
	outline: VariantTokens.outline.solid,
	ghost: VariantTokens.ghost.solid,
	danger: VariantTokens.danger.solid,
	success: VariantTokens.success.solid,
	warning: VariantTokens.warning.solid,
	info: VariantTokens.info.solid,
};

export const BUTTON_BASE_STYLES =
	"flex items-center overflow-hidden font-semibold relative justify-center gap-2 rounded-xl transition-all duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none px-4 py-2.5 text-sm cursor-pointer select-none";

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
	prefixClassName?: string;
	suffixClassName?: string;

	to?: string;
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
	prefixClassName,
	suffixClassName,
	to,
	...props
}: ButtonProps) {
	const isLoading =
		(typeof loading === "boolean" && loading) ||
		typeof loading === "number";

	const variantStyle =
		VariantTokens[variant]?.[tone] || VariantColors[variant];
	const navigate = useNavigate();

	const onClick = props.onClick;

	props.onClick = (e) => {
		if (to) navigate(to);
		onClick?.(e);
	};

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
					{prefix && (
						<DynamicIcon
							name={prefix}
							size={16}
							className={prefixClassName}
						/>
					)}
					{children}
					{suffix && (
						<DynamicIcon
							name={suffix}
							size={16}
							className={suffixClassName}
						/>
					)}
				</>
			)}
		</button>
	);
}
