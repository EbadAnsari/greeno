import { KeyboardEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppRoutes } from "../pages/router/route";
import { Button } from "./ui/Button";

export function SearchBar() {
	const [query, setQuery] = useState("");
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
					<span className="text-[20px] text-gray-400 material-symbols-outlined">
						search
					</span>
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder="Find fresh produce or health goals..."
						className="bg-transparent border-none outline-none w-full font-medium text-gray-800 placeholder:text-gray-400 text-sm sm:text-base"
					/>
					{query && (
						<button
							type="button"
							onClick={(event) => {
								setQuery("");
							}}
							className="text-gray-400 hover:text-gray-600"
						>
							<span className="text-[18px] material-symbols-outlined">
								close
							</span>
						</button>
					)}
				</div>

				<Button
					title="AI Smart Produce Search"
					className="flex justify-center items-center bg-[#ff9800] hover:bg-[#e68900] shadow-[#ff9800]/25 shadow-lg rounded-full w-12 sm:w-14 h-12 sm:h-14 text-white card-interaction shrink-0"
				>
					<span className="text-[22px] material-symbols-outlined">
						auto_awesome
					</span>
				</Button>
			</div>
		</section>
	);
}
