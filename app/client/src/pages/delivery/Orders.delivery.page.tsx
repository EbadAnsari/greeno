import { ModalType, OTPModal, useModal } from "@modal";
import { DeliveryService } from "@services";
import { AssignmentType, Order } from "@shared/types";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { MapPin, Package } from "lucide-react";
import { useEffect, useState } from "react";

export default function OrdersPage() {
	const { profile } = useDeliveryProfile();
	const { assignments, pickupAssignment } = useDeliveryAssignment();
	const [tab, setTab] = useState<"pending" | "completed">("pending");
	const [ordersMap, setOrdersMap] = useState<Record<string, Order>>({});
	const [selectedForOtp, setSelectedForOtp] = useState<{
		aid: string;
		oid: string;
	} | null>(null);

	const { modal } = useModal();

	useEffect(() => {
		if (selectedForOtp)
			modal(
				{ type: ModalType.Modal, name: <OTPModal /> },
				{
					state: { aid: selectedForOtp.aid, oid: selectedForOtp.oid },
					onClose: () => {
						setSelectedForOtp(null);
					},
				},
			);
	}, [selectedForOtp]);

	useEffect(() => {
		const loadOrders = async () => {
			const map: Record<string, Order> = {};
			for (const a of assignments) {
				if (!map[a.oid]) {
					const ord = await DeliveryService.getOrder(a.oid);
					if (ord) map[a.oid] = ord;
				}
			}
			setOrdersMap(map);
		};
		if (assignments.length > 0) {
			loadOrders();
		}
	}, [assignments]);

	const pendingAssignments = assignments.filter(
		(a) =>
			a.status !== AssignmentType.Status.Delivered &&
			a.status !== AssignmentType.Status.Failed,
	);
	const completedAssignments = assignments.filter(
		(a) => a.status === AssignmentType.Status.Delivered,
	);

	const list = tab === "pending" ? pendingAssignments : completedAssignments;

	return (
		<div className="space-y-4 p-4">
			{/* Top Tabs */}
			<div className="grid grid-cols-2 bg-slate-200/80 p-1 rounded-2xl font-bold text-xs">
				<button
					onClick={() => setTab("pending")}
					className={`py-2 rounded-xl transition ${
						tab === "pending"
							? "bg-white text-slate-800 shadow-xs"
							: "text-slate-500"
					}`}
				>
					Active & Assigned ({pendingAssignments.length})
				</button>
				<button
					onClick={() => setTab("completed")}
					className={`py-2 rounded-xl transition ${
						tab === "completed"
							? "bg-white text-slate-800 shadow-xs"
							: "text-slate-500"
					}`}
				>
					Delivered ({completedAssignments.length})
				</button>
			</div>

			{/* List */}
			<div className="space-y-3">
				{list.length === 0 ? (
					<div className="bg-white p-8 border border-slate-100 rounded-3xl text-slate-400 text-center">
						<Package className="mx-auto mb-2 w-8 h-8 text-slate-300" />
						<p className="text-xs">No {tab} orders found</p>
					</div>
				) : (
					list.map((assignment) => {
						const order = ordersMap[assignment.oid];
						const isPickedUp =
							assignment.status ===
							AssignmentType.Status.PickedUp;
						const customerName =
							order?.delivery?.address?.details?.fullName ||
							"Customer";
						const addressLocation =
							order?.delivery?.address?.location;
						const addressText = addressLocation
							? `${addressLocation.houseBuilding || ""}, ${addressLocation.streetArea || ""}, ${addressLocation.city || ""}`
							: "Delivery Address";

						return (
							<div
								key={assignment.aid}
								className="space-y-3 bg-white shadow-xs p-5 border border-slate-100 rounded-3xl"
							>
								<div className="flex justify-between items-center">
									<span className="font-mono font-bold text-slate-800 text-xs">
										#
										{assignment.oid.slice(-8).toUpperCase()}
									</span>
									<span
										className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
											assignment.status ===
											AssignmentType.Status.Delivered
												? "bg-emerald-100 text-emerald-700"
												: isPickedUp
													? "bg-sky-100 text-sky-700"
													: "bg-amber-100 text-amber-700"
										}`}
									>
										{assignment.status}
									</span>
								</div>

								{order && (
									<>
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
												Amount to collect:
											</span>
											<span className="font-bold text-slate-800">
												₹{order.price?.totalAmount || 0}{" "}
												(
												{order.paymentDetails.method ||
													"COD"}
												)
											</span>
										</div>
									</>
								)}

								{tab === "pending" && (
									<div className="flex gap-2 pt-2">
										{!isPickedUp ? (
											<button
												onClick={() =>
													pickupAssignment(
														assignment.aid,
														assignment.oid,
														profile.uid,
													)
												}
												className="flex-1 bg-slate-900 shadow-xs py-2.5 rounded-xl font-bold text-white text-xs"
											>
												Confirm Pickup
											</button>
										) : (
											<button
												onClick={() =>
													setSelectedForOtp({
														aid: assignment.aid,
														oid: assignment.oid,
													})
												}
												className="flex-1 bg-emerald-600 shadow-xs py-2.5 rounded-xl font-bold text-white text-xs"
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
