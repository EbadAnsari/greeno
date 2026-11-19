import { InvoiceButton } from "@components/checkout/InvoiceButton";
import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { ModalType, useModal } from "@modal";
import { Order, OrderType } from "@shared/types";
import { useCart, useOrder } from "@stores/client";

interface ActionButtonsProps {
	order: Order;
}

export function ActionButtons({ order }: Readonly<ActionButtonsProps>) {
	const { addToCart } = useCart();
	const { cancelOrder } = useOrder();
	const { success, error } = useToast();
	const { modal } = useModal();

	const isCancellable =
		order.status === OrderType.Status.Placed ||
		order.status === OrderType.Status.Preparing;

	console.log(isCancellable);

	// Reorder entire basket
	async function handleReorderEntireOrder(order: Order) {
		const { items } = order;
		if (items.length === 0) return;

		let addedCount = 0;
		items.map(async (item) => {
			if (item.product) {
				try {
					await addToCart(item.product, item.quantity || 1);
					addedCount += item.quantity || 1;
				} catch (err: any) {}
			}
		});

		if (addedCount > 0)
			success(`Added ${addedCount} harvest item(s) to basket!`);
		else error("Could not add products from this order.");
	}

	// Handle Cancel Order
	async function handleOrderCancel(oid: string) {
		modal(
			{
				type: ModalType.Prompt,
				title: "Confirm cancel?",
				description: "You will not be able to get the order.",
				icon: "alert-triangle",
				successButtonLabel: "Cancel Order",
				variant: "danger",
			},
			{
				async onConfirm() {
					try {
						await cancelOrder({ oid });
						success("Order cancelled successfully.");
					} catch (err: any) {
						error(err?.message || "Failed to cancel order.");
					}
				},
			},
		);
	}

	return (
		<div className="flex flex-wrap justify-between items-center gap-3 pt-3 border-gray-200/80 border-t">
			<div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
				{/* Invoice Download */}
				<div className="w-full sm:w-48">
					<InvoiceButton
						order={order}
						variant="outline"
						buttonText="DOWNLOAD INVOICE"
					/>
				</div>

				{/* Reorder All Items */}
				<Button
					variant="primary"
					prefix="rotate-ccw"
					onClick={() => handleReorderEntireOrder(order)}
				>
					{/* <RotateCcw className="w-3.5 h-3.5" /> */}
					<span>Reorder Entire Basket</span>
				</Button>
			</div>

			{/* Cancel Order Action (if eligible) */}
			{isCancellable && (
				<div className="w-full sm:w-auto">
					<Button
						variant="danger"
						onClick={() => handleOrderCancel(order.oid)}
					>
						Cancel Order
					</Button>
				</div>
			)}
		</div>
	);
}
