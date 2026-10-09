import React, { useState, useEffect } from "react";

export type PriceRangeOption = "all" | "under100" | "100to250" | "above250";

export interface ShopFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (range: PriceRangeOption) => void;
  minFreshness: number;
  onMinFreshnessChange?: (score: number) => void;
  onFreshnessChange?: (score: number) => void;
  selectedHealthGoal: string;
  onSelectHealthGoal?: (goal: string) => void;
  onHealthGoalChange?: (goal: string) => void;
  inStockOnly: boolean;
  onToggleInStockOnly?: () => void;
  onInStockChange?: (inStock: boolean) => void;
  onResetFilters?: () => void;
  onReset?: () => void;
  totalResults?: number;
}

export const ShopFilterModal: React.FC<ShopFilterModalProps> = ({
  isOpen,
  onClose,
  priceRange,
  onPriceRangeChange,
  minFreshness,
  onMinFreshnessChange,
  onFreshnessChange,
  selectedHealthGoal,
  onSelectHealthGoal,
  onHealthGoalChange,
  inStockOnly,
  onToggleInStockOnly,
  onInStockChange,
  onResetFilters,
  onReset,
  totalResults,
}) => {
  // Temporary controlled state inside modal
  const [tempPriceRange, setTempPriceRange] = useState<PriceRangeOption>(priceRange);
  const [tempMinFreshness, setTempMinFreshness] = useState<number>(minFreshness);
  const [tempHealthGoal, setTempHealthGoal] = useState<string>(selectedHealthGoal);
  const [tempInStockOnly, setTempInStockOnly] = useState<boolean>(inStockOnly);

  // Sync temporary state whenever modal opens or parent props update
  useEffect(() => {
    if (isOpen) {
      setTempPriceRange(priceRange);
      setTempMinFreshness(minFreshness);
      setTempHealthGoal(selectedHealthGoal);
      setTempInStockOnly(inStockOnly);
    }
  }, [isOpen, priceRange, minFreshness, selectedHealthGoal, inStockOnly]);

  if (!isOpen) return null;

  const healthGoals = [
    { id: "all", name: "All Goals" },
    { id: "iron", name: "Iron & Hemoglobin" },
    { id: "weight loss", name: "Weight Loss" },
    { id: "diabetes", name: "Blood Sugar / Diabetes" },
    { id: "immunity", name: "Immunity Boost" },
    { id: "glowing skin", name: "Glowing Skin" },
  ];

  const handleApply = () => {
    onPriceRangeChange(tempPriceRange);

    const freshnessCallback = onMinFreshnessChange || onFreshnessChange;
    if (freshnessCallback) freshnessCallback(tempMinFreshness);

    const goalCallback = onSelectHealthGoal || onHealthGoalChange;
    if (goalCallback) goalCallback(tempHealthGoal);

    if (onInStockChange) {
      onInStockChange(tempInStockOnly);
    } else if (onToggleInStockOnly && tempInStockOnly !== inStockOnly) {
      onToggleInStockOnly();
    }

    onClose();
  };

  const handleReset = () => {
    setTempPriceRange("all");
    setTempMinFreshness(0);
    setTempHealthGoal("all");
    setTempInStockOnly(false);

    const resetCallback = onResetFilters || onReset;
    if (resetCallback) resetCallback();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fade-in">
      <div
        className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2e7d32] text-2xl">
              tune
            </span>
            <div>
              <h3 className="text-lg font-black text-gray-900 tracking-tight">
                Filter Produce
              </h3>
              {totalResults !== undefined && (
                <span className="text-xs text-gray-400 font-semibold">
                  {totalResults} {totalResults === 1 ? "item" : "items"} available
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close filters"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="space-y-6">
          {/* Price Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
              Price Range
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "all", label: "All Prices" },
                { id: "under100", label: "Under ₹100" },
                { id: "100to250", label: "₹100 - ₹250" },
                { id: "above250", label: "Above ₹250" },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setTempPriceRange(p.id as PriceRangeOption)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                    tempPriceRange === p.id
                      ? "bg-[#2e7d32] text-white border-[#2e7d32] shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Min Freshness Score */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Min Freshness Score
              </label>
              <span className="text-xs font-black text-[#2e7d32]">
                {tempMinFreshness > 0 ? `${tempMinFreshness}%+ Fresh` : "Any"}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="98"
              step="2"
              value={tempMinFreshness}
              onChange={(e) => setTempMinFreshness(Number(e.target.value))}
              className="w-full accent-[#2e7d32] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-semibold text-gray-400 mt-1">
              <span>All</span>
              <span>90%</span>
              <span>95%</span>
              <span>98%</span>
            </div>
          </div>

          {/* Health Goals Filter */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
              Health & Wellness Goal
            </label>
            <div className="flex flex-wrap gap-2">
              {healthGoals.map((g) => {
                const isSelected = tempHealthGoal === g.id;
                return (
                  <button
                    key={g.id}
                    onClick={() => setTempHealthGoal(g.id)}
                    className={`px-3 py-2 rounded-full text-xs font-bold transition-all border ${
                      isSelected
                        ? "bg-[#ff9800] text-white border-[#ff9800] shadow-sm"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {g.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* In Stock Only Switch */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-bold text-gray-800">
              In Stock Only
            </span>
            <button
              type="button"
              onClick={() => setTempInStockOnly((prev) => !prev)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                tempInStockOnly ? "bg-[#2e7d32]" : "bg-gray-300"
              }`}
              aria-label="Toggle in stock only"
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform shadow-md ${
                  tempInStockOnly ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-8 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-xs hover:bg-gray-50 transition-colors"
          >
            Reset All
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 py-3 rounded-xl bg-[#2e7d32] text-white font-bold text-xs shadow-lg shadow-[#2e7d32]/25 hover:bg-[#256828] transition-all"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
