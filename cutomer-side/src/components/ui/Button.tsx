import { motion } from "framer-motion";
import { ButtonHTMLAttributes } from "react";

export type LoadingState = number | boolean;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "outline" | "ghost" | "danger";
	loading?: LoadingState;
	loadingText?: string;
}

export function Button({
	children,
	variant = "primary",
	className = "",
	disabled,
	loading = false,
	loadingText = "Loading",
	...props
}: ButtonProps) {
	const isLoading =
		(typeof loading === "boolean" && loading) ||
		typeof loading === "number";

	const base =
		"btn-press inline-flex items-center overflow-hidden relative justify-center gap-2 rounded-md font-display font-semibold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed";
	const variants = {
		primary: "bg-green text-black hover:bg-green-d px-4 py-3 text-sm",
		outline:
			"border border-border2 text-text2 hover:border-green hover:text-green px-4 py-3 text-sm",
		ghost: "text-text3 hover:text-text2 px-4 py-3 text-sm",
		danger: "bg-red text-white hover:opacity-90 px-4 py-3 text-sm",
	};
	return (
		<button
			className={`${base} ${variants[variant]} ${className}`}
			disabled={disabled || !!isLoading}
			{...props}
		>
			{isLoading ? (
				<>
					<motion.div
						className="top-0 left-0 absolute bg-black opacity-30 h-full"
						animate={{
							width: `${typeof loading === "number" ? loading * 100 : 0}%`,
						}}
						transition={{ duration: 0.2 }}
					></motion.div>
					<span>{loadingText}</span>
					<span className="border-2 border-current border-t-transparent rounded-full w-4 h-4 animate-spin"></span>
				</>
			) : (
				children
			)}
		</button>
	);
}
