import { Button } from "@components/ui/Button";
import { ModalLayout, useModal } from "@modal";
import { Assignment, OrderType } from "@shared/types";
import { useAdminAssignment, useAdminOrder } from "@stores/admin";
import { Check, Package, Search } from "lucide-react";
import { useMemo, useState } from "react";

interface AddOrderToAssignmentModalProps {
	aid: Assignment["aid"];
}

export function AddOrderToAssignmentModal({
	aid,
}: Readonly<AddOrderToAssignmentModalProps>) {
	const { event } = useModal();
	const { getAssignmentById, addOrderToAssignment } = useAdminAssignment();
	const { orders } = useAdminOrder();

	const assignment = getAssignmentById(aid);
	const [selectedOids, setSelectedOids] = useState<string[]>([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const eligibleOrders = useMemo(() => {
		const assignedOids = new Set(
			assignment?.orders.map((order) => order.oid) ?? [],
		);
		return orders.filter(
			(order) =>
				!assignedOids.has(order.oid) &&
				(order.status === OrderType.Status.Placed ||
					order.status === OrderType.Status.Preparing),
		);
	}, [assignment?.orders, orders]);

	const filteredOrders = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		if (!query) return eligibleOrders;
		return eligibleOrders.filter(
			(order) =>
				order.oid.toLowerCase().includes(query) ||
				order.delivery?.deliverySlot?.toLowerCase().includes(query) ||
				order.delivery?.address?.location?.city
					?.toLowerCase()
					.includes(query),
		);
	}, [eligibleOrders, searchQuery]);

	const toggleOrder = (oid: string) => {
		setSelectedOids((prev) =>
			prev.includes(oid)
				? prev.filter((id) => id !== oid)
				: [...prev, oid],
		);
		setError(null);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (selectedOids.length === 0) {
			setError("Please select at least one order to assign.");
			return;
		}

		setSubmitting(true);
		setError(null);
		try {
			await addOrderToAssignment({ aid, oids: selectedOids });
			event.onClose();
		} catch (err: any) {
			setError(err?.message || "Failed to add orders to assignment.");
		} finally {
			setSubmitting(false);
		}
	};

	if (eligibleOrders.length === 0)
		return (
			<ModalLayout
				title="Add Order to Assignment"
				subtitle="Select placed or preparing orders to assign"
			>
				<div className="flex flex-col items-center gap-3 pt-6 pb-2 text-center">
					<div className="flex justify-center items-center bg-amber-50 border border-amber-200 rounded-2xl w-12 h-12 text-amber-600">
						<Package className="w-6 h-6" />
					</div>
					<div className="space-y-1">
						<h4 className="font-bold text-gray-900 text-sm">
							No Eligible Orders Available
						</h4>
						<p className="max-w-xs text-gray-500 text-xs leading-relaxed">
							There are currently no placed or preparing orders
							available to add to this assignment.
						</p>
					</div>
					<div className="flex justify-end pt-4 border-gray-100 border-t w-full">
						<Button
							type="button"
							onClick={() => event.onClose()}
							className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
						>
							Close
						</Button>
					</div>
				</div>
			</ModalLayout>
		);

	return (
		<ModalLayout
			title="Add Order to Assignment"
			subtitle="Select one or more orders to assign to this vehicle"
		>
			<form
				onSubmit={handleSubmit}
				className="flex flex-col flex-1 gap-4 overflow-hidden"
			>
				{/* Search */}
				<div className="relative">
					<Search className="top-1/2 left-3 absolute w-4 h-4 text-gray-400 -translate-y-1/2" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search by Order ID, slot, or city..."
						className="py-2 pr-3 pl-9 border border-gray-200 focus:border-emerald-500 rounded-xl focus:outline-none w-full text-sm"
					/>
				</div>

				{/* Order List */}
				<div className="flex-1 space-y-2 pr-1 max-h-72 overflow-y-auto">
					{filteredOrders.length === 0 ? (
						<p className="py-6 text-gray-500 text-xs text-center">
							No matching orders found.
						</p>
					) : (
						filteredOrders.map((order) => {
							const isSelected = selectedOids.includes(order.oid);
							const itemCount = order.items?.length ?? 0;

							return (
								<button
									key={order.oid}
									type="button"
									onClick={() => toggleOrder(order.oid)}
									className={`flex items-center justify-between gap-3 w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
										isSelected
											? "bg-emerald-50/60 border-emerald-500 ring-1 ring-emerald-500/30"
											: "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
									}`}
								>
									<div className="space-y-0.5 min-w-0">
										<div className="flex items-center gap-2">
											<span className="font-mono font-semibold text-gray-900 text-xs truncate">
												#{order.oid}
											</span>
											<span className="bg-gray-100 px-2 py-0.5 rounded-full font-medium text-[10px] text-gray-700 uppercase">
												{order.status}
											</span>
										</div>
										<p className="text-gray-600 text-xs">
											₹{order.price?.totalAmount ?? 0}{" "}
											&middot; {itemCount}{" "}
											{itemCount === 1 ? "item" : "items"}{" "}
											&middot; Slot:{" "}
											{order.delivery?.deliverySlot ??
												"N/A"}
										</p>
									</div>

									<div
										className={`flex justify-center items-center rounded-md w-5 h-5 shrink-0 border transition-colors ${
											isSelected
												? "bg-emerald-600 border-emerald-600 text-white"
												: "border-gray-300 bg-white"
										}`}
									>
										{isSelected && (
											<Check className="w-3.5 h-3.5" />
										)}
									</div>
								</button>
							);
						})
					)}
				</div>

				{error && <p className="text-rose-600 text-xs">{error}</p>}

				{/* Footer Actions */}
				<div className="flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0">
					<Button
						type="button"
						onClick={() => event.onClose()}
						disabled={submitting}
						className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
					>
						Cancel
					</Button>
					<Button
						type="submit"
						loading={submitting}
						disabled={selectedOids.length === 0 || submitting}
						className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 shadow-sm hover:shadow px-5 py-2 rounded-xl font-semibold text-white text-sm transition-all cursor-pointer"
					>
						<span>
							Add{" "}
							{selectedOids.length > 0
								? `(${selectedOids.length})`
								: "Order"}
						</span>
					</Button>
				</div>
			</form>
		</ModalLayout>
	);
}
