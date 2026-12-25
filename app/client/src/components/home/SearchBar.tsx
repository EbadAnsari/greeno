import { KeyboardEvent, Ref } from "react";
import { twMerge } from "tailwind-merge";
import { Input } from "../ui/Input.ui";

interface SearchBarProps {
	query: string;
	onQueryChange: (query: string) => void;
	onSubmit?: () => void;
	placeholder?: string;
	className?: string;
	inputRef?: Ref<HTMLInputElement>;
}

export function SearchBar({
	query,
	onQueryChange,
	onSubmit,
	placeholder = "Search fruits, veggies & more",
	className,
	inputRef,
}: SearchBarProps) {
	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === "Enter") {
			e.preventDefault();
			onSubmit?.();
		}
	}

	return (
		<Input
			ref={inputRef as Ref<HTMLInputElement | HTMLSelectElement>}
			type="search"
			prefix="search"
			suffix="mic"
			prefixClassName="size-3.5 sm:size-4 stroke-primary mr-2"
			suffixClassName="size-3.5 sm:size-4 stroke-primary ml-2"
			containerClassName="bg-[#f9fbf7] px-3 sm:px-3.5 border border-[#E2E9DA] focus-within:border-primary/50 rounded-full transition-colors"
			inputClassName="py-1.5 sm:py-2 text-[13px] sm:text-sm leading-5 placeholder:text-[#7B8670]"
			aria-label="Search products"
			value={query}
			onChange={(e) => onQueryChange(e.target.value)}
			onKeyDown={handleKeyDown}
			placeholder={placeholder}
			className={twMerge("w-full", className)}
		/>
	);
}
