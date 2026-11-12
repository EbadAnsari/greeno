import { AppRoutes } from "@routes";
import { SearchIcon, Sparkles } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/Button";

export function SearchBar() {
	const [query, setQuery] = useState("sdfgds");
	const navigate = useNavigate();

	function handleKeyDown(e: KeyboardEvent) {
		e.preventDefault();
		if (e.key === "Enter" && query.trim())
			navigate(
				AppRoutes.app.shop.search(encodeURIComponent(query.trim())),
			);
	}

	return (
		<section className="z-20 relative px-6 pb-10">
			<div className="flex items-center gap-2 premium-shadow p-2 sm:p-3 border-white/80 rounded-full glass">
				<div className="flex items-center gap-3 bg-gray-50/80 px-5 py-3.5 rounded-full focus-within:ring-[#2e7d32]/30 focus-within:ring-2 transition-all grow">
					<SearchIcon className="stroke-gray-400" size={20} />
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						// onKeyDown={handleKeyDown}
						placeholder="Find fresh produce or health goals..."
						className="bg-transparent border-none outline-none w-full font-medium text-gray-800 placeholder:text-gray-400 text-sm sm:text-base"
					/>
					{query && (
						<Button
							variant="ghost"
							prefix="x"
							onClick={(event) => {
								setQuery("");
							}}
							className="p-1 w-min text-gray-400 hover:text-gray-600"
						></Button>
					)}
				</div>

				<Button
					title="AI Smart Produce Search"
					className="flex justify-center items-center bg-[#ff9800] hover:bg-[#e68900] shadow-[#ff9800]/25 shadow-lg rounded-full w-12 sm:w-14 h-12 sm:h-14 text-white card-interaction shrink-0"
				>
					<Sparkles className="fill-white" />
				</Button>
			</div>
		</section>
	);
}
