import { ModalType, OTPModal, useModal } from "@modal";
import { Address, AssignmentType, OrderType } from "@shared/types";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { MapPin, Package } from "lucide-react";
import { useState } from "react";

function formatDeliveryAddress(location?: Address["location"]): string {
	if (!location) return "Delivery Address";
	return (
		[
			location.houseBuilding,
			location.streetArea,
			location.landmark ? `Near ${location.landmark}` : null,
			location.city,
			location.pincode,
		]
			.filter(Boolean)
			.join(", ") || "Delivery Address"
	);
}

export default function OrdersPage() {
	const { profile } = useDeliveryProfile();
	const { assignments, pickupAssignment } = useDeliveryAssignment();
	const [tab, setTab] = useState<"pending" | "completed">("pending");
	const { modal } = useModal();

	const orders = assignments?.orders ?? [];

	const pendingOrders = orders.filter(
		({ status }) =>
			status !== OrderType.Status.Delivered &&
			status !== OrderType.Status.Cancelled,
	);

	const completedOrders = orders.filter(
		({ status }) => status === OrderType.Status.Delivered,
	);

	const list = tab === "pending" ? pendingOrders : completedOrders;

	return (
		<div className="space-y-4 p-4">
			{/* Top Tabs */}
			<div className="grid grid-cols-2 bg-slate-200/80 p-1 rounded-2xl font-bold text-xs">
				<button
					type="button"
					onClick={() => setTab("pending")}
					className={`py-2 rounded-xl transition ${
						tab === "pending"
							? "bg-white text-slate-800 shadow-xs"
							: "text-slate-500"
					}`}
				>
					Active & Assigned ({pendingOrders.length})
				</button>
				<button
					type="button"
					onClick={() => setTab("completed")}
					className={`py-2 rounded-xl transition ${
						tab === "completed"
							? "bg-white text-slate-800 shadow-xs"
							: "text-slate-500"
					}`}
				>
					Delivered ({completedOrders.length})
				</button>
			</div>

			{/* List */}
			<div className="space-y-3">
				{list.length === 0 || !assignments ? (
					<div className="bg-white p-8 border border-slate-100 rounded-3xl text-slate-400 text-center">
						<Package className="mx-auto mb-2 w-8 h-8 text-slate-300" />
						<p className="text-xs">No {tab} orders found</p>
					</div>
				) : (
					list.map((order) => {
						const isPickedUp =
							assignments.status ===
							AssignmentType.Status.PickedUp;
						const isDelivered =
							order.status === OrderType.Status.Delivered ||
							assignments.status ===
								AssignmentType.Status.Delivered;
						const customerName =
							order.delivery?.address?.details?.fullName ||
							"Customer";
						const addressText = formatDeliveryAddress(
							order.delivery?.address?.location,
						);

						return (
							<div
								key={order.oid}
								className="space-y-3 bg-white shadow-xs p-5 border border-slate-100 rounded-3xl"
							>
								<div className="flex justify-between items-center">
									<div>
										<span className="font-mono font-bold text-slate-800 text-xs">
											#{order.oid.slice(-8).toUpperCase()}
										</span>
										<span className="ml-2 font-mono text-[10px] text-slate-400">
											Assignment #
											{assignments.aid
												.slice(-6)
												.toUpperCase()}
										</span>
									</div>
									<span
										className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
											isDelivered
												? "bg-emerald-100 text-emerald-700"
												: isPickedUp
													? "bg-sky-100 text-sky-700"
													: "bg-amber-100 text-amber-700"
										}`}
									>
										{assignments.status}
									</span>
								</div>

								<div className="space-y-1 text-slate-600 text-xs">
									<p className="font-semibold text-slate-800">
										Customer: {customerName}
									</p>
									<p className="flex items-start gap-1 text-[11px] text-slate-500">
										<MapPin className="mt-0.5 w-3.5 h-3.5 text-rose-500 shrink-0" />
										{addressText}
									</p>
								</div>

								<div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-xl text-xs">
									<span className="text-slate-500">
										Order amount:
									</span>
									<span className="font-bold text-slate-800">
										₹{order.price?.totalAmount ?? 0}
										{order.delivery?.deliverySlot && (
											<span className="ml-1.5 font-normal text-slate-500">
												({order.delivery.deliverySlot})
											</span>
										)}
									</span>
								</div>

								{tab === "pending" && (
									<div className="flex gap-2 pt-2">
										{!isPickedUp ? (
											<button
												type="button"
												onClick={() =>
													pickupAssignment(
														assignments.aid,
														order.oid,
														profile.uid,
													)
												}
												className="flex-1 bg-slate-900 shadow-xs py-2.5 rounded-xl font-bold text-white text-xs cursor-pointer"
											>
												Confirm Pickup
											</button>
										) : (
											<button
												type="button"
												onClick={() =>
													modal(
														{
															type: ModalType.Modal,
															name: <OTPModal />,
														},
														{
															state: {
																aid: assignments.aid,
																oid: order.oid,
															},
														},
													)
												}
												className="flex-1 bg-emerald-600 shadow-xs py-2.5 rounded-xl font-bold text-white text-xs cursor-pointer"
											>
												Complete with Customer OTP
											</button>
										)}
									</div>
								)}
							</div>
						);
					})
				)}
			</div>
		</div>
	);
}
