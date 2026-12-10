import { AppRoutes } from "@routes";
import { KeyboardEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "./ui/Input.ui";

export function SearchBar() {
	const [query, setQuery] = useState("");
	const navigate = useNavigate();

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === "Enter" && query.trim()) {
			e.preventDefault();
			navigate(
				AppRoutes.app.shop.search(encodeURIComponent(query.trim())),
			);
		}
	}

	return (
		<section className="z-20 relative px-6 pb-6">
			{/* <div className=""> */}
			{/* <SearchIcon className="stroke-current shrink-0" size={20} /> */}
			<Input
				type="search"
				prefix="search"
				suffix="mic"
				prefixClassName="size-5 stroke-primary mr-3"
				suffixClassName="size-5 stroke-primary"
				containerClassName="border-0 bg-transparent"
				inputClassName="text-lg"
				aria-label="Search products"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				onKeyDown={handleKeyDown}
				placeholder="Search fruits, veggies & more"
				className="flex items-center gap-2.5 bg-white shadow-[0_3px_7px_rgba(0,0,0,0.13)] my-2.5 sm:my-3.5 mb-3.75 sm:mb-5.5 px-3.5 py-1.75 rounded-[40px]"
				// className="flex-1 bg-transparent py-2 border-0 outline-none min-w-0 text-[#333] text-[clamp(13px,2.8vw,24px)] placeholder:text-gray-400"
			/>
			{/* {query && (
					<Button
						variant="ghost"
						prefix="x"
						onClick={() => {
							setQuery("");
						}}
						className="p-1 w-min text-gray-400 hover:text-gray-600"
					/>
				)} */}
			{/* <button
				type="button"
				aria-label="Voice search"
				className="flex justify-center items-center bg-white shadow-[0_3px_7px_rgba(0,0,0,0.13)] p-2 rounded-[40px] min-w-[36px] min-h-[36px] text-[green] shrink-0"
			>
				<Mic className="stroke-current" size={20} />
			</button> */}
			{/* </div> */}
		</section>
	);
}
