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
			prefixClassName="size-5 stroke-primary mr-3"
			suffixClassName="size-5 stroke-primary"
			containerClassName="border-0 bg-transparent"
			inputClassName="text-lg"
			aria-label="Search products"
			value={query}
			onChange={(e) => onQueryChange(e.target.value)}
			onKeyDown={handleKeyDown}
			placeholder={placeholder}
			className={twMerge(
				"flex items-center gap-2.5 bg-white shadow-[0_3px_7px_rgba(0,0,0,0.13)] my-2.5 sm:my-3.5 mb-3.75 sm:mb-5.5 px-3.5 py-1.75 rounded-[40px]",
				className,
			)}
		/>
	);
}
