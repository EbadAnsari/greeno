import { CExtract, Vomit } from "@shared/types";
import { Eye, EyeOff } from "lucide-react";
import {
	ForwardedRef,
	forwardRef,
	HTMLInputTypeAttribute,
	InputHTMLAttributes,
	KeyboardEvent,
	ReactNode,
	SelectHTMLAttributes,
	useState,
} from "react";
import { twMerge } from "tailwind-merge";

export interface SelectOption {
	label: string;
	value: string | number;
	disabled?: boolean;
}

interface BaseInputProps {
	label?: string;
	error?: string;
	prefix?: ReactNode;
	suffix?: ReactNode;
	onEnterKeyHit?: () => void;
}

type RemoveBaseProps<T extends BaseInputProps> = Vomit<T, keyof BaseInputProps>;

export type PasswordInputProps = BaseInputProps & {
	type: "password";
	eyeToggle: boolean;
	ref: ForwardedRef<HTMLInputElement>;
} & Vomit<InputHTMLAttributes<HTMLInputElement>, "prefix">;

export type InputProps = BaseInputProps & {
	type: CExtract<
		HTMLInputTypeAttribute,
		"text" | "email" | "number" | "search" | "tel"
	>;
	eyeToggle?: undefined;
	options?: null;
	ref: ForwardedRef<HTMLInputElement>;
} & Vomit<InputHTMLAttributes<HTMLInputElement>, "prefix">;

export type SelectProps = BaseInputProps & {
	type: "select";
	options: SelectOption[];
	ref: ForwardedRef<HTMLSelectElement>;
} & Vomit<SelectHTMLAttributes<HTMLSelectElement>, "prefix">;

export type InputComponentProps = InputProps | PasswordInputProps | SelectProps;

export const SelectValue = forwardRef<
	HTMLSelectElement,
	Vomit<RemoveBaseProps<SelectProps>, "type">
>(({ options, ...selectProps }, ref) => {
	return (
		<select {...selectProps} ref={ref}>
			{options.map(({ value, label, ...optionProps }) => (
				<option
					value={value}
					className="bg-white py-1 text-gray-800"
					{...optionProps}
				>
					{label}
				</option>
			))}
		</select>
	);
});

export const InputValue = forwardRef<
	HTMLInputElement,
	RemoveBaseProps<InputProps | PasswordInputProps>
>(({ type, eyeToggle, className, ...inputProps }, ref) => (
	<input
		ref={ref}
		type={type === "password" && eyeToggle ? "text" : type}
		className={`flex-1 min-w-0 bg-transparent outline-none py-3 text-text1 text-sm placeholder:text-text3 font-display [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${className}`}
		{...inputProps}
	/>
));

export const Input = forwardRef<
	HTMLInputElement | HTMLSelectElement,
	InputComponentProps
>(
	(
		{ label, suffix, prefix, error, onEnterKeyHit, onKeyDown, ...props },
		ref,
	) => {
		const [eyeToggle, setEyeToggle] = useState(false);

		props.className = twMerge(
			"flex-1 bg-transparent py-3 outline-none min-w-0 font-display text-text1 placeholder:text-text3 text-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]",
			props.className,
		);

		function handleKeyDown(event: KeyboardEvent<HTMLInputElement | HTMLSelectElement>) {
			(onKeyDown as any)?.(event);
			if (event.key === "Enter" && onEnterKeyHit) onEnterKeyHit();
		}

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
					{props.type === "select" ? (
						<SelectValue
							{...(props as any)}
							ref={ref as ForwardedRef<HTMLSelectElement>}
							onKeyDown={handleKeyDown as any}
						/>
					) : (
						<InputValue
							{...(props as any)}
							eyeToggle={eyeToggle}
							ref={ref as ForwardedRef<HTMLInputElement>}
							onKeyDown={handleKeyDown as any}
						/>
					)}
					{suffix && (
						<span className="ml-2 text-text3 text-sm shrink-0">
							{suffix}
						</span>
					)}
					{props.type === "password" && (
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
