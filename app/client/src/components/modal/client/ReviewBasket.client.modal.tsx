import { ProductComponent } from "@components/shop/product";
import { Button } from "@components/ui/Button";
import { ModalLayout, useModal } from "@modal";
import { Cart, Product } from "@shared/types";
import { useState } from "react";

export interface BasketEntry extends Pick<Cart, "product" | "quantity"> {}

interface ReviewBasketModalProps {
	basketType: string;
	budget: number | null;
	initialItems: BasketEntry[];
	onQuantityChange: (product: Product, delta: number) => void;
	onRemoveItem: (pid: string) => void;
	onCommitToCart: (items: BasketEntry[]) => Promise<void>;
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

	function adjustItem(product: Product, delta: number) {
		onQuantityChange(product, delta);
		setItems((prev) =>
			prev
				.map((item) =>
					item.product.pid === product.pid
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
		<ModalLayout
			title="Review Your Basket"
			subtitle={`${basketType} Basket · ${budget !== null ? `Budget ₹${budget}` : "No limit"}`}
			icon="list-checks"
		>
			<div className="flex-1 space-y-2.5 pr-1 overflow-y-auto">
				{items.length === 0 ? (
					<div className="bg-[#f8fbf5] p-6 border border-[#e6ebe2] rounded-2xl text-center">
						<p className="font-semibold text-[#52604f] text-sm">
							Your basket has no items left.
						</p>
					</div>
				) : (
					items.map((entry) => (
						<ProductComponent.Card
							key={entry.product.pid}
							variant="review-basket"
							product={entry.product}
							quantity={entry.quantity}
							onQuantityChange={adjustItem}
							onRemove={removeEntry}
						/>
					))
				)}
			</div>

			<div className="bg-[#f3f8ee] mt-2 mb-4 p-3 border border-[#dce5d7] rounded-2xl text-xs">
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
					loading={submitting}
					disabled={items.length === 0}
					onClick={handleAddAllToCart}
					className="flex-2 rounded-full"
				>
					Add Basket to Cart · ₹{totalAmount}
				</Button>
			</div>
		</ModalLayout>
	);
}
