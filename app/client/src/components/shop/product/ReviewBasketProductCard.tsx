import { Minus, Plus, Trash2 } from "lucide-react";
import { ReviewBasketCardVariantProps } from "./ProductCard.types";

export function ReviewBasketProductCard({
	product,
	quantity,
	onQuantityChange,
	onRemove,
}: ReviewBasketCardVariantProps) {
	return (
		<div className="flex items-center gap-3 bg-[#fcfdfb] p-2.5 border border-[#e6ebe2] rounded-2xl">
			<img
				src={product.media.image}
				alt={product.name}
				className="bg-white p-1 border border-[#edf0ea] rounded-xl w-14 h-14 object-cover shrink-0"
			/>
			<div className="flex-1 min-w-0">
				<h4 className="font-bold text-[#172019] text-sm truncate">
					{product.name}
				</h4>
				<p className="text-[#52604f] text-xs">
					{product.pricing.unit} · ₹{product.pricing.price}
				</p>
			</div>

			<div className="flex items-center gap-1 bg-[#eaf8d9] px-1.5 py-1 rounded-full font-bold text-[#17520e] text-xs shrink-0">
				<button
					type="button"
					onClick={() => onQuantityChange(product, -1)}
					aria-label={`Decrease ${product.name}`}
					className="flex justify-center items-center hover:bg-white/70 rounded-full w-6 h-6 cursor-pointer"
				>
					<Minus className="w-3 h-3" />
				</button>
				<span className="min-w-4 text-center">{quantity}</span>
				<button
					type="button"
					onClick={() => onQuantityChange(product, 1)}
					aria-label={`Increase ${product.name}`}
					className="flex justify-center items-center hover:bg-white/70 rounded-full w-6 h-6 cursor-pointer"
				>
					<Plus className="w-3 h-3" />
				</button>
			</div>

			<b className="min-w-12 font-bold text-[#172019] text-sm text-right shrink-0">
				₹{product.pricing.price * quantity}
			</b>

			<button
				type="button"
				onClick={() => onRemove(product.pid)}
				aria-label={`Remove ${product.name}`}
				className="p-1 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
			>
				<Trash2 className="w-4 h-4" />
			</button>
		</div>
	);
}
