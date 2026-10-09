import React from "react";

interface QuantitySelectorProps {
  quantity: number;
  unit: string;
  onUpdateQuantity: (newQty: number) => void;
  inStock?: boolean;
  productName?: string;
  size?: "sm" | "md" | "lg";
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  unit,
  onUpdateQuantity,
  inStock = true,
  productName = "product",
  size = "md",
}) => {
  if (!inStock) {
    return (
      <div className="bg-gray-100 text-gray-500 text-sm font-bold px-4 py-2.5 rounded-2xl flex items-center justify-center border border-gray-200">
        Currently Out of Stock
      </div>
    );
  }

  const isLg = size === "lg";

  return (
    <div className="flex items-center justify-between bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-1.5 sm:p-2">
      <div className="flex items-center gap-1.5 pl-2">
        <span className="material-symbols-outlined text-emerald-700 text-sm sm:text-base">
          scale
        </span>
        <span className="text-xs sm:text-sm font-bold text-emerald-900">
          Unit: <span className="font-extrabold">{unit}</span>
        </span>
      </div>

      <div className="flex items-center bg-[#2e7d32] text-white rounded-xl shadow-sm overflow-hidden">
        <button
          onClick={() => onUpdateQuantity(Math.max(0, quantity - 1))}
          className={`${
            isLg ? "w-10 h-10 text-lg" : "w-8 h-8 text-base"
          } flex items-center justify-center hover:bg-white/20 transition-colors font-black active:scale-95`}
          aria-label={`Decrease ${productName} quantity`}
        >
          -
        </button>

        <span className={`px-3 ${isLg ? "text-base" : "text-sm"} font-black min-w-[32px] text-center`}>
          {quantity === 0 ? 1 : quantity}
        </span>

        <button
          onClick={() => onUpdateQuantity(quantity === 0 ? 1 : quantity + 1)}
          className={`${
            isLg ? "w-10 h-10 text-lg" : "w-8 h-8 text-base"
          } flex items-center justify-center hover:bg-white/20 transition-colors font-black active:scale-95`}
          aria-label={`Increase ${productName} quantity`}
        >
          +
        </button>
      </div>
    </div>
  );
};
