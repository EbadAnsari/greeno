import React from "react";

interface ShopSearchProps {
  query: string;
  onQueryChange: (query: string) => void;
  onOpenAiSearch: () => void;
}

export const ShopSearch: React.FC<ShopSearchProps> = ({
  query,
  onQueryChange,
  onOpenAiSearch,
}) => {
  return (
    <div className="relative mb-6">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="glass p-2.5 rounded-full premium-shadow flex items-center gap-2 border-white/80 bg-white/95"
      >
        <div className="flex-grow flex items-center gap-3 px-4 py-3 bg-gray-50/90 rounded-full focus-within:ring-2 focus-within:ring-[#2e7d32]/30 transition-all">
          <span className="material-symbols-outlined text-gray-400 text-[20px]">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search fruits, vegetables, health boxes..."
            className="bg-transparent border-none outline-none font-medium text-gray-800 w-full placeholder:text-gray-400 text-sm sm:text-base"
            aria-label="Search fruits, vegetables, boxes..."
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search query"
            >
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenAiSearch}
          title="AI Smart Search"
          aria-label="AI Smart Produce Search"
          className="w-12 h-12 bg-[#ff9800] hover:bg-[#e68900] text-white rounded-full flex items-center justify-center card-interaction shadow-lg shadow-[#ff9800]/25 shrink-0"
        >
          <span className="material-symbols-outlined text-[22px]">
            auto_awesome
          </span>
        </button>
      </form>
    </div>
  );
};
