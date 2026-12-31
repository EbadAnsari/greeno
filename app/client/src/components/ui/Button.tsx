import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Vomit } from "@shared/types";
import {
	ButtonHTMLAttributes,
	MouseEvent,
	Ref,
	useEffect,
	useState,
} from "react";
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
		subtle: "bg-primary/12 text-primary-border hover:bg-primary/18 hover:text-primary-darker active:bg-primary/25 active:border-primary shadow-2xs focus-visible:ring-primary/35",
		solid: "bg-primary text-white hover:bg-primary-hover active:bg-primary-active shadow-xs focus-visible:ring-primary/35",
		border: "border-primary/50",
		text: "text-primary-border",
	},
	secondary: {
		subtle: "bg-secondary-subtle border border-secondary-border text-secondary hover:bg-[#DFEFCE] hover:border-secondary-border hover:text-secondary active:scale-[0.97] focus-visible:ring-secondary/35",
		solid: "bg-secondary border border-secondary text-white hover:bg-[#1a440b] active:bg-[#143608] shadow-xs focus-visible:ring-secondary/35",
		border: "border-secondary-border",
		text: "text-secondary",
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
		subtle: "bg-success-subtle border border-success-border text-success-text hover:bg-emerald-100 hover:border-emerald-400 hover:text-emerald-950 active:bg-emerald-200/70 active:border-emerald-500 focus-visible:ring-success/35",
		solid: "bg-success border border-emerald-700 text-white hover:bg-emerald-700 hover:border-emerald-800 active:bg-emerald-800 shadow-xs focus-visible:ring-success/35",
		border: "border-success-border",
		text: "text-success-text",
	},
	danger: {
		subtle: "bg-danger-subtle border border-danger-border text-danger-text hover:bg-rose-100 hover:border-rose-400 hover:text-rose-950 active:bg-rose-200/70 active:border-rose-500 focus-visible:ring-danger/35",
		solid: "bg-danger border border-rose-700 text-white hover:bg-rose-700 hover:border-rose-800 active:bg-rose-800 shadow-xs focus-visible:ring-danger/35",
		border: "border-danger-border",
		text: "text-danger-text",
	},
	warning: {
		subtle: "bg-warning-subtle border border-warning-border text-warning-text hover:bg-amber-100 hover:border-amber-400 hover:text-amber-950 active:bg-amber-200/70 active:border-amber-500 focus-visible:ring-warning/35",
		solid: "bg-warning border border-amber-600 text-white hover:bg-amber-600 hover:border-amber-700 active:bg-amber-700 shadow-xs focus-visible:ring-warning/35",
		border: "border-warning-border",
		text: "text-warning-text",
	},
	info: {
		subtle: "bg-info-subtle border border-info-border text-info-text hover:bg-sky-100 hover:border-sky-400 hover:text-sky-950 active:bg-sky-200/70 active:border-sky-500 focus-visible:ring-info/35",
		solid: "bg-info border border-sky-700 text-white hover:bg-sky-700 hover:border-sky-800 active:bg-sky-800 shadow-xs focus-visible:ring-info/35",
		border: "border-info-border",
		text: "text-info-text",
	},
	"3d": {
		subtle: "bg-linear-to-b from-secondary-subtle to-[#dcecc8] border border-secondary-border text-secondary shadow-xs hover:brightness-[0.98] active:scale-[0.99] focus-visible:ring-secondary/35",
		solid: "bg-linear-to-b from-3d-from to-3d-to text-white shadow-sm hover:brightness-105 active:scale-[0.99] focus-visible:ring-primary/35",
		border: "border-3d-to",
		text: "text-3d-from",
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
	"3d": VariantTokens["3d"].solid,
};

/**
 * Size scale tokens governing spacing, typography, radius, icon size, and spinner dimensions.
 */
export const SizeTokens = {
	xxs: {
		classes: "p-1.5 text-[8px] leading-none gap-1 rounded-lg",
		iconOnlyClasses: "size-[19px] p-0.5 text-[8px] leading-none rounded-lg",
		iconSize: 10,
		spinner: "w-2 h-2 border-[1.5px]",
	},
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
	"relative flex w-full items-center justify-center overflow-hidden font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-pointer select-none";

export type LoadingState = number | boolean;

export interface ButtonProps extends Vomit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"prefix"
> {
	variant?: Variant;
	/**
	 * Defaults to "solid" for "primary" and "3d" variants, and "subtle" (light bg + prominent border/text)
	 * for all other semantic variants.
	 */
	tone?: Tone;
	size?: ButtonSize;
	autoResize?: boolean;
	minResize?: ButtonSize;
	maxResize?: ButtonSize;
	iconOnly?: boolean;
	loading?: LoadingState;
	loadingText?: string;
	prefix?: IconName;
	suffix?: IconName;
	prefixClassName?: string;
	suffixClassName?: string;
	prefixOnClick?: () => void;
	suffixOnClick?: () => void;
	to?: string;
	ref?: Ref<HTMLButtonElement>;
}

export function Button({
	children,
	variant = "primary",
	tone,
	size = "md",
	autoResize = false,
	minResize = "xxs",
	maxResize = "xl",
	iconOnly,
	className = "",
	disabled,
	loading = false,
	loadingText = "Loading",
	prefix,
	suffix,
	prefixClassName,
	suffixClassName,
	prefixOnClick,
	suffixOnClick,
	to,
	onClick,
	ref,
	...props
}: ButtonProps) {
	const isLoading =
		(typeof loading === "boolean" && loading) ||
		typeof loading === "number";

	const SIZE_ORDER: ButtonSize[] = ["xxs", "xs", "sm", "md", "lg", "xl"];

	function getResponsiveSize(
		baseSize: ButtonSize,
		minResize: ButtonSize = "xxs",
		maxResize: ButtonSize = "xl",
	): ButtonSize {
		const minIdx = SIZE_ORDER.indexOf(minResize);
		const maxIdx = Math.max(minIdx, SIZE_ORDER.indexOf(maxResize));
		const clamp = (i: number) =>
			SIZE_ORDER[Math.min(maxIdx, Math.max(minIdx, i))];

		const idx = SIZE_ORDER.indexOf(baseSize);
		if (typeof window === "undefined") return clamp(idx);
		const width = window.innerWidth;
		if (width < 640) return clamp(idx - 1);
		if (width >= 1024) return clamp(idx + 1);
		return clamp(idx);
	}

	const [effectiveSize, setEffectiveSize] = useState<ButtonSize>(() =>
		autoResize ? getResponsiveSize(size, minResize, maxResize) : size,
	);

	useEffect(() => {
		if (!autoResize) {
			setEffectiveSize(size);
			return;
		}
		const update = () =>
			setEffectiveSize(getResponsiveSize(size, minResize, maxResize));
		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, [autoResize, size, minResize, maxResize]);

	const resolvedTone: Tone =
		tone ??
		(variant === "primary" || variant === "3d" ? "solid" : "subtle");
	const variantStyle =
		VariantTokens[variant]?.[resolvedTone] ?? VariantColors[variant];
	const sizeToken = SizeTokens[effectiveSize] ?? SizeTokens.md;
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
							onClick={prefixOnClick}
							className={twMerge("shrink-0", prefixClassName)}
						/>
					)}
					{children}
					{suffix && (
						<DynamicIcon
							name={suffix}
							onClick={suffixOnClick}
							size={sizeToken.iconSize}
							className={twMerge("shrink-0", suffixClassName)}
						/>
					)}
				</>
			)}
		</button>
	);
}
