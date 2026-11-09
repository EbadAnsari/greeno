import { AppRoutes } from "@routes";
import { useAddress, useClientProfile, useOrder } from "@stores/client";
import { timeAgo } from "@utils/time.utils";
import { Link } from "react-router-dom";

export function Overview() {
	const { profile } = useClientProfile();
	const { orders } = useOrder();
	const { address } = useAddress();

	return (
		<div className="space-y-6">
			{/* Section Title */}
			<div className="flex justify-between items-center pb-4 border-gray-100 border-b">
				<div>
					<h2 className="font-heading font-black text-gray-900 text-lg">
						Account Overview
					</h2>
					<p className="font-medium text-gray-500 text-xs">
						Summary of your profile, active orders, and preferences
					</p>
				</div>
				<Link
					to={AppRoutes.app.profile.tab("edit")}
					className="flex items-center gap-1 font-bold text-[#2e7d32] text-xs hover:underline cursor-pointer"
				>
					<span>Edit Profile</span>
				</Link>
			</div>

			{/* Personal Profile Details Card */}
			<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
				{[
					{ label: "Full Name", text: profile.details.fullName },
					{
						label: "Mobile Number",
						text: profile.details.mobileNumber,
					},
					{ label: "Email Address", text: profile.details.email },
					{
						label: "Primary Health Goal",
						text:
							profile.primaryHealthGoal ??
							"General Family Nutrition",
					},
				].map(({ label, text }, index) => (
					<div
						key={index}
						className="space-y-1 bg-gray-50/80 p-4 border border-gray-100 rounded-2xl"
					>
						<span className="font-bold text-[10px] text-gray-400 uppercase tracking-widest">
							{label}
						</span>
						<p className="font-extrabold text-gray-900 text-sm">
							{text}
						</p>
					</div>
				))}
			</div>

			{/* Active Order Banner / Recent Order */}
			<div className="space-y-3 pt-2">
				<div className="flex justify-between items-center">
					<h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">
						Recent Harvest Order
					</h3>
					<Link
						to={AppRoutes.app.profile.tab("orders")}
						className="font-bold text-[#2e7d32] text-xs hover:underline cursor-pointer"
					>
						View All
					</Link>
				</div>

				{orders.length === 0 ? (
					<div className="p-6 border border-gray-200 border-dashed rounded-2xl text-center">
						<span className="text-gray-300 text-3xl material-symbols-outlined">
							receipt_long
						</span>
						<p className="mt-1 font-bold text-gray-800 text-xs">
							No harvest orders placed yet
						</p>
						<p className="mt-0.5 text-[11px] text-gray-500">
							Order farm-fresh produce before 6 PM for
							next-morning delivery!
						</p>
						<Link
							to={AppRoutes.app.shop.index}
							className="inline-block bg-[#2e7d32] hover:bg-[#256828] mt-3 px-4 py-2 rounded-xl font-bold text-white text-xs transition-colors"
						>
							Explore Produce
						</Link>
					</div>
				) : (
					<div className="space-y-3 bg-gray-50/70 p-4 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center">
							<div>
								<span className="font-mono font-bold text-gray-900 text-xs">
									{orders[0].oid}
								</span>
								<span className="block text-[10px] text-gray-400">
									Placed on {timeAgo(orders[0].createdAt)}
								</span>
							</div>
							<span className="bg-emerald-100 px-2.5 py-1 rounded-full font-extrabold text-[10px] text-emerald-800 uppercase">
								{orders[0].status}
							</span>
						</div>
						<div className="flex justify-between items-center pt-2 border-gray-200/60 border-t text-xs">
							<span className="text-gray-600">
								{orders[0].items.length} Item(s) •{" "}
								<strong className="text-gray-900">
									₹{orders[0].price.totalAmount}
								</strong>
							</span>
							<Link
								to={AppRoutes.app.profile.tab("orders")}
								className="font-bold text-[#2e7d32] hover:underline cursor-pointer"
							>
								Track Order →
							</Link>
						</div>
					</div>
				)}
			</div>

			{/* Default Address Preview */}
			<div className="space-y-3 pt-2">
				<div className="flex justify-between items-center">
					<h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">
						Default Delivery Address
					</h3>
					<Link
						to={AppRoutes.app.profile.tab("address")}
						className="font-bold text-[#2e7d32] text-xs hover:underline cursor-pointer"
					>
						Manage Addresses
					</Link>
				</div>

				{address.length === 0 ? (
					<div className="flex sm:flex-row flex-col justify-between sm:items-center gap-3 bg-amber-50/60 p-4 border border-amber-200/60 rounded-2xl text-xs">
						<div className="flex items-center gap-2">
							<span className="text-amber-600 text-lg material-symbols-outlined">
								home_pin
							</span>
							<span className="text-amber-900">
								No delivery address saved yet. Add one for quick
								checkout.
							</span>
						</div>
						<Link
							to={AppRoutes.app.profile.tab("address")}
							className="bg-amber-600 hover:bg-amber-700 px-3 py-1.5 rounded-lg font-bold text-white text-xs transition-colors shrink-0"
						>
							+ Add Address
						</Link>
					</div>
				) : (
					<div className="bg-gray-50/70 p-4 border border-gray-100 rounded-2xl text-xs">
						<div className="flex items-center gap-2 mb-1">
							<span className="bg-emerald-100 px-2 py-0.5 rounded-md font-bold text-[10px] text-emerald-800 uppercase">
								{address[0].details.type}
							</span>
							<span className="font-bold text-gray-900">
								{address[0].details.fullName}
							</span>
						</div>
						<p className="text-gray-600 leading-relaxed">
							{address[0].location.houseBuilding},{" "}
							{address[0].location.streetArea},{" "}
							{address[0].location.city} -{" "}
							{address[0].location.pincode}
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
