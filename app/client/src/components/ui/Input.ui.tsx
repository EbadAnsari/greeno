import { Vomit } from "@shared/types";
import { Eye, EyeOff } from "lucide-react";
import { forwardRef, InputHTMLAttributes, ReactNode, useState } from "react";

interface InputProps extends Vomit<
	InputHTMLAttributes<HTMLInputElement>,
	"prefix"
> {
	label?: string;
	error?: string;
	prefix?: ReactNode;
	suffix?: ReactNode;
	onEnterKeyHit?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
	(
		{
			type,
			label,
			error,
			prefix,
			suffix,
			onEnterKeyHit,
			className = "",
			...props
		},
		ref,
	) => {
		const [eyeToggle, setEyeToggle] = useState(false);

		return (
			<div className="flex flex-col gap-1.5 w-full">
				{label && (
					<label className="font-semibold text-[11px] text-gray-400 text-text3 uppercase tracking-widest">
						{label}
					</label>
				)}
				<div
					className={`flex items-center bg-surface border border-gray-200 bg-gray-50 rounded-xl px-3 transition-colors focus-within:border-green ${error ? "border-red" : "border-border"}`}
				>
					{prefix && (
						<span className="mr-2 text-text3 text-sm shrink-0">
							{prefix}
						</span>
					)}
					<input
						ref={ref}
						type={type === "password" && eyeToggle ? "text" : type}
						className={`flex-1 min-w-0 bg-transparent outline-none py-3 text-text1 text-sm placeholder:text-text3 font-display [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${className}`}
						{...props}
						onKeyDown={(e) => {
							if (e.key === "Enter" && onEnterKeyHit) {
								onEnterKeyHit();
							}
						}}
					/>
					{suffix && (
						<span className="ml-2 text-text3 text-sm shrink-0">
							{suffix}
						</span>
					)}
					{type === "password" && (
						<span
							className="ml-2 text-text3 text-sm cursor-pointer shrink-0"
							onClick={() => {
								setEyeToggle(!eyeToggle);
							}}
						>
							{eyeToggle ? (
								<Eye size={16} />
							) : (
								<EyeOff size={16} />
							)}
						</span>
					)}
				</div>
				{error && <p className="text-red text-xs">{error}</p>}
			</div>
		);
	},
);
