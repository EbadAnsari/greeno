import React from "react";
import { CATEGORIES } from "../../data/mockData";

interface CategoryScrollerProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryScroller: React.FC<CategoryScrollerProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const categoriesList = [
    { id: "all", name: "All Produce", icon: "grid_view", colorClass: "text-[#2e7d32]" },
    ...CATEGORIES,
  ];

  return (
    <div className="mb-6 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Categories
        </h3>
        {selectedCategory !== "all" && (
          <button
            onClick={() => onSelectCategory("all")}
            className="text-xs font-semibold text-[#2e7d32] hover:underline"
          >
            Reset filter
          </button>
        )}
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth">
        {categoriesList.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 card-interaction ${
                isSelected
                  ? "bg-[#2e7d32] text-white shadow-md shadow-[#2e7d32]/25 scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-100 shadow-sm"
              }`}
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  isSelected ? "text-white" : cat.colorClass || "text-gray-500"
                }`}
              >
                {cat.icon}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
