import { ModalType, OTPModal, useModal } from "@modal";
import { AppRoutes } from "@routes";
import {
	Address,
	AssignmentType,
	DeliveryBoyType,
	OrderType,
} from "@shared/types";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import {
	ArrowRight,
	Bike,
	CheckCircle,
	Clock,
	MapPin,
	PackageCheck,
	PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";

function formatDeliveryLocation(location?: Address["location"]): string {
	if (!location) return "Customer delivery address in city";
	return (
		[
			location.houseBuilding,
			location.streetArea,
			location.landmark ? `Near ${location.landmark}` : null,
			location.city,
			location.pincode,
		]
			.filter(Boolean)
			.join(", ") || "Customer delivery address in city"
	);
}

export default function DashboardPage() {
	const { profile } = useDeliveryProfile();
	const { assignments, pickupAssignment } = useDeliveryAssignment();
	const { modal } = useModal();

	const orders = assignments?.orders ?? [];
	const completedCount = orders.filter(
		(order) => order.status === OrderType.Status.Delivered,
	).length;
	const isOnline =
		profile.presense === DeliveryBoyType.Presence.Online ||
		profile.availability === DeliveryBoyType.Availability.OnDelivery;

	const activeAssignment =
		assignments &&
		assignments.status !== AssignmentType.Status.Delivered &&
		assignments.status !== AssignmentType.Status.Failed
			? assignments
			: null;
	const activeOrders = activeAssignment?.orders ?? [];
	const isOutForDelivery =
		activeAssignment?.status === AssignmentType.Status.PickedUp ||
		activeAssignment?.status === AssignmentType.Status.OutForDelivery;

	return (
		<div className="space-y-4 p-4">
			{/* Delivery Boy Identity Banner */}
			<div className="bg-linear-to-r from-slate-900 to-slate-800 shadow-lg p-5 rounded-3xl text-white">
				<div className="flex justify-between items-center">
					<div>
						<span className="font-semibold text-[11px] text-emerald-400 uppercase tracking-wider">
							Assigned Delivery Fleet
						</span>
						<h2 className="mt-0.5 font-extrabold text-xl tracking-tight">
							{profile.details.fullName ||
								"Company Delivery Partner"}
						</h2>
						<p className="flex items-center gap-1.5 mt-1 text-slate-300 text-xs">
							<Bike className="w-3.5 h-3.5 text-emerald-400" />
							{activeAssignment?.deliveryVehicle?.vehicleDetails
								?.numberPlate ||
								profile.drivingLicense?.number ||
								"No Vehicle Assigned"}{" "}
							•{" "}
							<span className="capitalize">
								{activeAssignment?.deliveryVehicle?.category ||
									profile.drivingLicense?.wheeler}
							</span>
						</p>
					</div>
					<div className="flex justify-center items-center bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl w-12 h-12 font-bold text-emerald-400 text-lg">
						{profile.details.fullName.charAt(0)}
					</div>
				</div>

				{/* Quick Stats Grid */}
				<div className="gap-3 grid grid-cols-2 mt-5 pt-4 border-white/10 border-t">
					<div className="bg-white/5 p-3 rounded-2xl">
						<span className="text-[11px] text-slate-400">
							Completed Today
						</span>
						<p className="mt-0.5 font-black text-white text-2xl">
							{profile.metrics?.completedToday ?? completedCount}
						</p>
					</div>
					<div className="bg-white/5 p-3 rounded-2xl">
						<span className="text-[11px] text-slate-400">
							Rating
						</span>
						<p className="mt-0.5 font-black text-amber-400 text-2xl">
							★ {profile.metrics?.rating ?? 5.0}
						</p>
					</div>
				</div>
			</div>

			{/* Active Assignment Orders List */}
			{activeAssignment ? (
				<div className="space-y-4 bg-white shadow-sm p-5 border border-slate-100 rounded-3xl">
					<div className="flex justify-between items-center">
						<span className="inline-flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 border border-amber-200 rounded-full font-bold text-amber-700 text-xs">
							<Clock className="w-3 h-3" />
							{isOutForDelivery
								? "Out For Delivery"
								: "Assigned by Admin"}
						</span>
						<span className="font-mono text-slate-400 text-xs">
							#{activeAssignment.aid.slice(-6).toUpperCase()} ·{" "}
							{activeOrders.length}{" "}
							{activeOrders.length === 1 ? "order" : "orders"}
						</span>
					</div>

					{activeOrders.length === 0 ? (
						<p className="py-4 text-slate-400 text-xs text-center">
							No orders in this assignment.
						</p>
					) : (
						<div className="space-y-3">
							{activeOrders.map((order) => {
								const customerName =
									order.delivery?.address?.details
										?.fullName || "Customer";
								const customerPhone =
									order.delivery?.address?.details
										?.mobileNumber;
								const addressText = formatDeliveryLocation(
									order.delivery?.address?.location,
								);

								return (
									<div
										key={order.oid}
										className="space-y-2.5 bg-slate-50 p-3.5 border border-slate-100 rounded-2xl"
									>
										<div className="flex justify-between items-start gap-2">
											<div className="min-w-0">
												<h3 className="font-bold text-slate-800 text-sm truncate">
													{customerName}
												</h3>
												<div className="flex items-start gap-1.5 mt-1 text-slate-600 text-xs">
													<MapPin className="mt-0.5 w-3.5 h-3.5 text-rose-500 shrink-0" />
													<span>{addressText}</span>
												</div>
											</div>
											<span className="font-mono font-bold text-[11px] text-slate-500 shrink-0">
												#
												{order.oid
													.slice(-6)
													.toUpperCase()}
											</span>
										</div>

										<div className="flex flex-wrap justify-between items-center gap-2 pt-1 border-slate-200/70 border-t text-xs">
											<span className="font-bold text-slate-800">
												₹{order.price?.totalAmount || 0}
											</span>

											<div className="flex items-center gap-2">
												{customerPhone && (
													<a
														href={`tel:${customerPhone}`}
														className="inline-flex items-center gap-1 bg-white hover:bg-slate-100 px-2.5 py-1.5 border border-slate-200 rounded-lg font-semibold text-[11px] text-slate-700 transition"
													>
														<PhoneCall className="w-3 h-3 text-emerald-600" />
														Call
													</a>
												)}
												<a
													href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
														addressText,
													)}`}
													target="_blank"
													rel="noreferrer"
													className="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 border border-emerald-200 rounded-lg font-semibold text-[11px] text-emerald-700 transition"
												>
													<MapPin className="w-3 h-3 text-emerald-600" />
													Map
												</a>
												{isOutForDelivery &&
													order.status !==
														OrderType.Status
															.Delivered && (
														<button
															type="button"
															onClick={() =>
																modal(
																	{
																		type: ModalType.Modal,
																		name: (
																			<OTPModal />
																		),
																	},
																	{
																		state: {
																			aid: activeAssignment.aid,
																			oid: order.oid,
																		},
																	},
																)
															}
															className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1.5 rounded-lg font-semibold text-[11px] text-white transition cursor-pointer"
														>
															<CheckCircle className="w-3 h-3" />
															Verify OTP
														</button>
													)}
											</div>
										</div>
									</div>
								);
							})}
						</div>
					)}

					{/* Pickup Action */}
					{!isOutForDelivery && activeOrders[0] && (
						<button
							type="button"
							onClick={() =>
								pickupAssignment(
									activeAssignment.aid,
									activeOrders[0].oid,
									profile.uid,
								)
							}
							className="flex justify-center items-center gap-2 bg-slate-900 shadow-md py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-98 transition cursor-pointer"
						>
							<PackageCheck className="w-4 h-4 text-emerald-400" />
							Confirm Pickup at Mandi / Hub
						</button>
					)}
				</div>
			) : (
				<div className="bg-white shadow-xs p-8 border border-slate-100 rounded-3xl text-center">
					<div className="flex justify-center items-center bg-slate-100 mx-auto rounded-2xl w-14 h-14 text-slate-400">
						<PackageCheck className="w-7 h-7" />
					</div>
					<h3 className="mt-3 font-bold text-slate-700 text-base">
						No Active Orders
					</h3>
					<p className="mt-1 text-slate-400 text-xs">
						{isOnline
							? "Waiting for admin to assign next delivery task..."
							: "You are currently offline. Turn on duty to receive assigned orders."}
					</p>
				</div>
			)}

			{/* Recent Assignments */}
			<div className="bg-white shadow-xs p-5 border border-slate-100 rounded-3xl">
				<div className="flex justify-between items-center pb-3 border-slate-100 border-b">
					<h3 className="font-bold text-slate-800 text-sm">
						Assigned Orders List
					</h3>
					<Link
						to={AppRoutes.delivery.orders}
						className="flex items-center gap-0.5 font-semibold text-emerald-600 text-xs"
					>
						View All <ArrowRight className="w-3 h-3" />
					</Link>
				</div>

				<div className="space-y-2 mt-3">
					{orders.length === 0 ? (
						<p className="py-3 text-slate-400 text-xs text-center">
							No assigned orders found.
						</p>
					) : (
						orders.slice(0, 3).map((order) => (
							<div
								key={order.oid}
								className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl text-xs"
							>
								<div className="min-w-0">
									<p className="font-mono font-bold text-slate-800">
										#{order.oid.slice(-6).toUpperCase()}
									</p>
									<p className="text-[10px] text-slate-400 truncate">
										{order.delivery?.address?.details
											?.fullName || "Customer"}{" "}
										· ₹{order.price?.totalAmount ?? 0}
									</p>
								</div>
								<span
									className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
										order.status ===
										OrderType.Status.Delivered
											? "bg-emerald-100 text-emerald-700"
											: "bg-amber-100 text-amber-700"
									}`}
								>
									{order.status}
								</span>
							</div>
						))
					)}
				</div>
			</div>
		</div>
	);
}
