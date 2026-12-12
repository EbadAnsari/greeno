import { Button } from "@components/ui/Button";
import { useModal } from "@modal";
import { Product } from "@shared/types";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

export interface ReviewBasketEntry {
	product: Product;
	quantity: number;
}

interface ReviewBasketModalProps {
	basketType: string;
	budget: number | null;
	initialItems: ReviewBasketEntry[];
	onQuantityChange: (product: Product, delta: number) => void;
	onRemoveItem: (pid: string) => void;
	onCommitToCart: (items: ReviewBasketEntry[]) => Promise<void>;
}

export function ReviewBasketModal({
	basketType,
	budget,
	initialItems,
	onQuantityChange,
	onRemoveItem,
	onCommitToCart,
}: ReviewBasketModalProps) {
	const { event } = useModal();
	const [items, setItems] = useState(initialItems);
	const [submitting, setSubmitting] = useState(false);

	const totalAmount = items.reduce(
		(sum, entry) => sum + entry.product.pricing.price * entry.quantity,
		0,
	);
	const totalPacks = items.reduce((sum, entry) => sum + entry.quantity, 0);
	const overBudget = budget !== null && totalAmount > budget;

	function adjustItem(entry: ReviewBasketEntry, delta: number) {
		onQuantityChange(entry.product, delta);
		setItems((prev) =>
			prev
				.map((item) =>
					item.product.pid === entry.product.pid
						? { ...item, quantity: item.quantity + delta }
						: item,
				)
				.filter((item) => item.quantity > 0),
		);
	}

	function removeEntry(pid: string) {
		onRemoveItem(pid);
		setItems((prev) => prev.filter((item) => item.product.pid !== pid));
	}

	async function handleAddAllToCart() {
		if (items.length === 0 || submitting) return;
		setSubmitting(true);
		try {
			await onCommitToCart(items);
			event.onClose();
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<div className="relative flex flex-col bg-white shadow-2xl p-5 sm:p-6 border border-[#e6ebe2] rounded-3xl w-full max-w-lg max-h-[88vh] animate-scale-up">
			<div className="flex justify-between items-start gap-3 pb-3 border-[#e6ebe2] border-b">
				<div>
					<h3 className="font-heading font-extrabold text-[#174c16] text-xl">
						Review Your Basket
					</h3>
					<p className="mt-0.5 text-[#52604f] text-xs">
						{basketType} Basket ·{" "}
						{budget !== null ? `Budget ₹${budget}` : "No limit"}
					</p>
				</div>
				<button
					type="button"
					onClick={event.onClose}
					aria-label="Close review modal"
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 text-gray-500 cursor-pointer shrink-0"
				>
					<X className="w-4 h-4" />
				</button>
			</div>

			<div className="flex-1 space-y-2.5 my-4 pr-1 overflow-y-auto">
				{items.length === 0 ? (
					<div className="bg-[#f8fbf5] p-6 border border-[#e6ebe2] rounded-2xl text-center">
						<p className="font-semibold text-[#52604f] text-sm">
							Your basket has no items left.
						</p>
					</div>
				) : (
					items.map((entry) => (
						<div
							key={entry.product.pid}
							className="flex items-center gap-3 bg-[#fcfdfb] p-2.5 border border-[#e6ebe2] rounded-2xl"
						>
							<img
								src={entry.product.media.image}
								alt={entry.product.name}
								className="bg-white p-1 border border-[#edf0ea] rounded-xl w-14 h-14 object-contain shrink-0"
							/>
							<div className="flex-1 min-w-0">
								<h4 className="font-bold text-[#172019] text-sm truncate">
									{entry.product.name}
								</h4>
								<p className="text-[#52604f] text-xs">
									{entry.product.pricing.unit} · ₹
									{entry.product.pricing.price}
								</p>
							</div>

							<div className="flex items-center gap-1 bg-[#eaf8d9] px-1.5 py-1 rounded-full font-bold text-[#17520e] text-xs shrink-0">
								<button
									type="button"
									onClick={() => adjustItem(entry, -1)}
									aria-label={`Decrease ${entry.product.name}`}
									className="flex justify-center items-center hover:bg-white/70 rounded-full w-6 h-6 cursor-pointer"
								>
									<Minus className="w-3 h-3" />
								</button>
								<span className="min-w-4 text-center">
									{entry.quantity}
								</span>
								<button
									type="button"
									onClick={() => adjustItem(entry, 1)}
									aria-label={`Increase ${entry.product.name}`}
									className="flex justify-center items-center hover:bg-white/70 rounded-full w-6 h-6 cursor-pointer"
								>
									<Plus className="w-3 h-3" />
								</button>
							</div>

							<b className="min-w-12 font-bold text-[#172019] text-sm text-right shrink-0">
								₹{entry.product.pricing.price * entry.quantity}
							</b>

							<button
								type="button"
								onClick={() => removeEntry(entry.product.pid)}
								aria-label={`Remove ${entry.product.name}`}
								className="p-1 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
							>
								<Trash2 className="w-4 h-4" />
							</button>
						</div>
					))
				)}
			</div>

			<div className="bg-[#f3f8ee] mb-4 p-3 border border-[#dce5d7] rounded-2xl text-xs">
				<div className="flex justify-between items-center font-semibold text-[#172019]">
					<span>
						{items.length} products · {totalPacks}{" "}
						{totalPacks === 1 ? "pack" : "packs"}
					</span>
					<span className="font-extrabold text-[#17520e] text-base">
						₹{totalAmount}
					</span>
				</div>
				{budget !== null && (
					<div
						className={`mt-1 font-bold ${
							overBudget ? "text-amber-700" : "text-[#216c08]"
						}`}
					>
						{overBudget
							? `₹${totalAmount - budget} over your ₹${budget} budget`
							: `₹${budget - totalAmount} remaining of ₹${budget} budget`}
					</div>
				)}
			</div>

			<div className="flex flex-wrap items-center gap-2.5">
				<Button
					type="button"
					variant="outline"
					onClick={event.onClose}
					className="flex-1 rounded-full"
				>
					Keep Editing
				</Button>
				<Button
					type="button"
					variant="primary"
					tone="solid"
					loading={submitting}
					disabled={items.length === 0}
					onClick={handleAddAllToCart}
					className="flex-2 rounded-full"
				>
					Add Basket to Cart · ₹{totalAmount}
				</Button>
			</div>
		</div>
	);
}
