import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { CExtract, Vomit } from "@shared/types";
import { Eye, EyeOff } from "lucide-react";
import {
	ForwardedRef,
	forwardRef,
	HTMLInputTypeAttribute,
	InputHTMLAttributes,
	KeyboardEvent,
	SelectHTMLAttributes,
	TextareaHTMLAttributes,
	useState,
} from "react";
import { twMerge } from "tailwind-merge";

export interface SelectOption {
	label: string;
	value: string | number;
	disabled?: boolean;
	selected?: boolean;
}

interface BaseInputProps {
	label?: string;
	error?: string;
	prefix?: IconName;
	suffix?: IconName;
	onEnterKeyHit?: () => void;
}

type RemoveBaseProps<T extends BaseInputProps> = Vomit<T, keyof BaseInputProps>;

export interface InputProps
	extends
		BaseInputProps,
		Vomit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
	type: CExtract<
		HTMLInputTypeAttribute,
		"text" | "email" | "number" | "search" | "tel" | "checkbox" | "date"
	>;
	eyeToggle?: undefined;
	options?: null;
	ref: ForwardedRef<HTMLInputElement>;
}

export interface PasswordInputProps
	extends
		BaseInputProps,
		Vomit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
	type: "password";
	eyeToggle: boolean;
	ref: ForwardedRef<HTMLInputElement>;
}

export interface TextAreaInputProps
	extends
		BaseInputProps,
		Vomit<TextareaHTMLAttributes<HTMLTextAreaElement>, "prefix"> {
	type: "textarea";
	ref: ForwardedRef<HTMLTextAreaElement>;
}

export interface SelectProps
	extends
		BaseInputProps,
		Vomit<SelectHTMLAttributes<HTMLSelectElement>, "prefix"> {
	type: "select";
	options: SelectOption[];
	placeholder?: string;
	ref: ForwardedRef<HTMLSelectElement>;
}

export type InputComponentProps =
	| InputProps
	| Vomit<PasswordInputProps, "eyeToggle">
	| TextAreaInputProps
	| SelectProps;

const SelectValue = forwardRef<
	HTMLSelectElement,
	Vomit<RemoveBaseProps<SelectProps>, "type">
>(({ options, className, ...selectProps }, ref) => (
	<select
		id={selectProps.name}
		className={twMerge(className, "text-[length:inherit]")}
		{...selectProps}
		ref={ref}
	>
		{options.map(({ value, label, selected, ...optionProps }, index) => (
			<option
				key={index}
				value={value}
				selected={selected}
				className="bg-white py-1 text-gray-800"
				{...optionProps}
			>
				{label}
			</option>
		))}
	</select>
));

const InputValue = forwardRef<
	HTMLInputElement,
	RemoveBaseProps<InputProps | PasswordInputProps>
>(({ type, eyeToggle, className, ...inputProps }, ref) => (
	<input
		ref={ref}
		type={type === "password" && eyeToggle ? "text" : type}
		id={inputProps.name}
		className={twMerge(className)}
		{...inputProps}
	/>
));

const TextAreaValue = forwardRef<
	HTMLTextAreaElement,
	RemoveBaseProps<TextAreaInputProps>
>(({ type, ...textAreaProps }, ref) => (
	<textarea ref={ref} id={textAreaProps.name} {...textAreaProps} />
));

export const Input = forwardRef<
	HTMLInputElement | HTMLSelectElement,
	InputComponentProps
>(
	(
		{
			label,
			suffix,
			prefix,
			error,
			className,
			onEnterKeyHit,
			onKeyDown,
			...props
		},
		ref,
	) => {
		const [eyeToggle, setEyeToggle] = useState(false);

		const disabledClassName = props.disabled ? "cursor-not-allowed" : "";

		const inputClassName = twMerge(
			"flex-1 bg-transparent py-3 outline-none w-full min-w-max font-display text-[length:inherit] text-text1 placeholder:text-text3 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none resize-none [appearance:textfield]",
			disabledClassName,
		);

		function handleKeyDown(
			event: KeyboardEvent<HTMLInputElement | HTMLSelectElement>,
		) {
			(onKeyDown as any)?.(event);
			if (event.key === "Enter" && onEnterKeyHit) onEnterKeyHit();
		}

		return (
			<div
				className={twMerge(
					"flex gap-1.5 text-sm",
					props.type !== "checkbox"
						? "w-full flex-col"
						: "flex-row-reverse",
					className,
					disabledClassName,
				)}
			>
				{label && (
					<label
						htmlFor={props.name}
						className={twMerge(
							"font-semibold text-[11px] tracking-widest",
							props.type !== "checkbox"
								? "text-gray-400 uppercase"
								: "text-slate-700 text-sm",
						)}
					>
						{`${label} ${props.required ? "*" : ""}`}
					</label>
				)}
				<div
					className={twMerge(
						"flex items-center bg-surface px-3 focus-within:border-green rounded-xl text-[length:inherit] transition-colors",
						error ? "border-red" : "border-border",
						props.type !== "checkbox"
							? "bg-gray-50 border border-gray-200"
							: "",
					)}
				>
					{prefix && (
						<span className="mr-2 text-sm shrink-0">
							<DynamicIcon
								name={prefix}
								size={16}
								className="stroke-gray-400"
							/>
						</span>
					)}
					{(() => {
						switch (props.type) {
							case "select":
								return (
									<SelectValue
										{...(props as any)}
										className={inputClassName}
										ref={ref}
										onKeyDown={handleKeyDown as any}
									/>
								);
							case "textarea":
								return (
									<TextAreaValue
										{...(props as any)}
										className={inputClassName}
										ref={ref}
										onKeyDown={handleKeyDown as any}
									/>
								);
							default:
								return (
									<InputValue
										{...(props as any)}
										className={inputClassName}
										eyeToggle={eyeToggle}
										ref={ref}
										onKeyDown={handleKeyDown as any}
									/>
								);
						}
					})()}
					{suffix && (
						<span className="ml-2 text-sm shrink-0">
							<DynamicIcon
								name={suffix}
								size={16}
								className="stroke-gray-400"
							/>
						</span>
					)}
					{props.type === "password" && (
						<span
							className="ml-2 text-sm cursor-pointer shrink-0"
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
				{error && <p className="text-red-500 text-xs">{error}</p>}
			</div>
		);
	},
);
