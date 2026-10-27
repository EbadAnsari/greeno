interface ShopSearchProps {
	query: string;
	onQueryChange: (query: string) => void;
}

export function ShopSearch({ query, onQueryChange }: ShopSearchProps) {
	return (
		<div className="relative mb-6">
			<form
				onSubmit={(e) => e.preventDefault()}
				className="flex items-center gap-2 bg-white/95 premium-shadow p-2.5 border-white/80 rounded-full glass"
			>
				<div className="flex items-center gap-3 bg-gray-50/90 px-4 py-3 rounded-full focus-within:ring-[#2e7d32]/30 focus-within:ring-2 transition-all grow">
					<span className="text-[20px] text-gray-400 material-symbols-outlined">
						search
					</span>
					<input
						type="text"
						value={query}
						onChange={(e) => onQueryChange(e.target.value)}
						placeholder="Search fruits, vegetables, health boxes..."
						className="bg-transparent border-none outline-none w-full font-medium text-gray-800 placeholder:text-gray-400 text-sm sm:text-base"
						aria-label="Search fruits, vegetables, boxes..."
					/>
					{query && (
						<button
							type="button"
							onClick={() => onQueryChange("")}
							className="text-gray-400 hover:text-gray-600 transition-colors"
							aria-label="Clear search query"
						>
							<span className="text-[18px] material-symbols-outlined">
								close
							</span>
						</button>
					)}
				</div>

				<button
					type="button"
					title="AI Smart Search"
					aria-label="AI Smart Produce Search"
					className="flex justify-center items-center bg-[#ff9800] hover:bg-[#e68900] shadow-[#ff9800]/25 shadow-lg rounded-full w-12 h-12 text-white card-interaction shrink-0"
				>
					<span className="text-[22px] material-symbols-outlined">
						auto_awesome
					</span>
				</button>
			</form>
		</div>
	);
}
