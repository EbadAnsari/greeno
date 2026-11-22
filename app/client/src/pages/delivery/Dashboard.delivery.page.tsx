import { ModalType, OTPModal, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { DeliveryService } from "@services";
import { AssignmentType, DeliveryBoyType, Order } from "@shared/types";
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
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardPage() {
	const { profile } = useDeliveryProfile();
	const { assignments, activeAssignment, pickupAssignment } =
		useDeliveryAssignment();
	const { modal } = useModal();

	const [activeOrder, setActiveOrder] = useState<Order | null>(null);
	const [loadingOrder, setLoadingOrder] = useState(false);

	useEffect(() => {
		if (!activeAssignment) {
			setActiveOrder(null);
			return;
		}

		setLoadingOrder(true);
		DeliveryService.getOrder(activeAssignment.oid)
			.then((ord) => setActiveOrder(ord))
			.finally(() => setLoadingOrder(false));
	}, [activeAssignment]);

	const completedCount = assignments.filter(
		(a) => a.status === AssignmentType.Status.Delivered,
	).length;
	const isOnline =
		profile.presense === DeliveryBoyType.Presence.Online ||
		profile.availability === DeliveryBoyType.Availability.OnDelivery;

	const customerName =
		activeOrder?.delivery?.address?.details?.fullName || "Customer";
	const addressLocation = activeOrder?.delivery?.address?.location;
	const addressText = addressLocation
		? `${addressLocation.houseBuilding || ""}, ${addressLocation.streetArea || ""}, ${addressLocation.city || ""}`
		: "Customer delivery address in city";
	const customerPhone = activeOrder?.delivery?.address?.details?.mobileNumber;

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
							{profile.vehicleDetails?.vehicleNumber ||
								"Fleet Vehicle"}{" "}
							•{" "}
							<span className="capitalize">
								{profile.vehicleDetails?.vehicleType ||
									"Scooter"}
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

			{/* Active Assigned Order Card */}
			{activeAssignment ? (
				<div className="space-y-4 bg-white shadow-sm p-5 border border-slate-100 rounded-3xl">
					<div className="flex justify-between items-center">
						<span className="inline-flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 border border-amber-200 rounded-full font-bold text-amber-700 text-xs">
							<Clock className="w-3 h-3" />
							{activeAssignment.status ===
							AssignmentType.Status.PickedUp
								? "Out For Delivery"
								: "Assigned by Admin"}
						</span>
						<span className="font-mono text-slate-400 text-xs">
							#{activeAssignment.oid.slice(-6).toUpperCase()}
						</span>
					</div>

					{loadingOrder ? (
						<div className="py-6 text-slate-400 text-xs text-center">
							Loading order info...
						</div>
					) : (
						<>
							<div>
								<h3 className="font-bold text-slate-800 text-base">
									Deliver to: {customerName}
								</h3>
								<div className="flex items-start gap-1.5 mt-1 text-slate-600 text-xs">
									<MapPin className="mt-0.5 w-3.5 h-3.5 text-rose-500 shrink-0" />
									<span>{addressText}</span>
								</div>
							</div>

							<div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl text-xs">
								<span className="text-slate-500">
									Items:{" "}
									<strong>
										{activeOrder?.items?.length || 1} items
									</strong>
								</span>
								<span className="font-bold text-slate-800">
									₹{activeOrder?.price?.totalAmount || 0} (
									{activeOrder?.paymentDetails.method ||
										"COD"}
									)
								</span>
							</div>

							{/* Actions: Navigation & Contact */}
							<div className="gap-2 grid grid-cols-2">
								{customerPhone && (
									<a
										href={`tel:${customerPhone}`}
										className="flex justify-center items-center gap-1.5 bg-slate-100 hover:bg-slate-200 py-2.5 rounded-xl font-bold text-slate-700 text-xs transition"
									>
										<PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
										Call Customer
									</a>
								)}
								<a
									href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
										addressText,
									)}`}
									target="_blank"
									rel="noreferrer"
									className="flex justify-center items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 py-2.5 border border-emerald-200 rounded-xl font-bold text-emerald-700 text-xs transition"
								>
									<MapPin className="w-3.5 h-3.5 text-emerald-600" />
									Google Maps
								</a>
							</div>

							{/* Main Workflow Action */}
							{activeAssignment.status !==
							AssignmentType.Status.PickedUp ? (
								<button
									onClick={() =>
										pickupAssignment(
											activeAssignment.aid,
											activeAssignment.oid,
											profile.uid,
										)
									}
									className="flex justify-center items-center gap-2 bg-slate-900 shadow-md py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-98 transition"
								>
									<PackageCheck className="w-4 h-4 text-emerald-400" />
									Confirm Pickup at Mandi / Hub
								</button>
							) : (
								<button
									onClick={() =>
										modal(
											{
												type: ModalType.Modal,
												name: <OTPModal />,
											},
											{
												state: {
													aid: activeAssignment.aid,
													oid: activeAssignment.oid,
												},
												onClose: () => {
													setActiveOrder(null);
												},
											},
										)
									}
									className="flex justify-center items-center gap-2 bg-emerald-600 shadow-emerald-600/25 shadow-lg py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-98 transition"
								>
									<CheckCircle className="w-4 h-4" />
									Verify OTP & Complete Delivery
								</button>
							)}
						</>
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

			{/* Recent Completed Deliveries */}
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
					{assignments.length === 0 ? (
						<p className="py-3 text-slate-400 text-xs text-center">
							No assignments found.
						</p>
					) : (
						assignments.slice(0, 3).map((a) => (
							<div
								key={a.aid}
								className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl text-xs"
							>
								<div>
									<p className="font-mono font-bold text-slate-800">
										#{a.oid.slice(-6).toUpperCase()}
									</p>
									<p className="text-[10px] text-slate-400">
										Status: {a.status}
									</p>
								</div>
								<span
									className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
										a.status ===
										AssignmentType.Status.Delivered
											? "bg-emerald-100 text-emerald-700"
											: "bg-amber-100 text-amber-700"
									}`}
								>
									{a.status}
								</span>
							</div>
						))
					)}
				</div>
			</div>
		</div>
	);
}
