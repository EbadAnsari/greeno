import { Button } from "@components/ui/Button";
import { AppRoutes, ProfileTabs } from "@routes";
import { OrderType } from "@shared/types";
import {
	useAddress,
	useClientProfile,
	useOrder,
	useWishlist,
} from "@stores/client";
import {
	ArrowUpRight,
	Heart,
	LogOut,
	Mail,
	MapPin,
	Package,
	Pencil,
	Phone,
	Sparkles,
	Truck,
} from "lucide-react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface StatCardProps {
	tab: ProfileTabs;
	title: string;
	value: string | number;
	subtitle?: string;
	icon: ReactNode;
	highlight?: boolean;
}

function StatCard({
	tab,
	title,
	value,
	subtitle,
	icon,
	highlight = false,
}: StatCardProps) {
	return (
		<Link
			to={AppRoutes.app.profile.page(tab)}
			className={`group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 backdrop-blur-md border cursor-pointer flex flex-col justify-between ${
				highlight
					? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/30 hover:border-emerald-300/50 shadow-lg shadow-emerald-950/20"
					: "bg-white/[0.07] hover:bg-white/12 border-white/10 hover:border-white/20 shadow-md shadow-black/10"
			} hover:-translate-y-0.5 active:translate-y-0`}
		>
			<div className="flex justify-between items-start gap-2">
				<div
					className={`p-2.5 rounded-xl border transition-colors ${
						highlight
							? "bg-emerald-400/20 border-emerald-300/30 text-emerald-300 group-hover:bg-emerald-400/30"
							: "bg-white/10 border-white/10 text-emerald-200 group-hover:bg-white/15"
					}`}
				>
					{icon}
				</div>
				<div className="text-white/40 group-hover:text-white transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transform">
					<ArrowUpRight size={16} />
				</div>
			</div>

			<div className="mt-3">
				<p className="font-heading font-black text-white text-2xl leading-tight tracking-tight">
					{value}
				</p>
				<p className="mt-0.5 font-semibold text-[11px] text-emerald-200/90 uppercase tracking-wider">
					{title}
				</p>
				{subtitle && (
					<p className="mt-0.5 font-medium text-[11px] text-emerald-100/70 truncate">
						{subtitle}
					</p>
				)}
			</div>
		</Link>
	);
}

export function ProfileHeroBanner() {
	const { profile, logOut } = useClientProfile();
	const { orders, getTotalOrderCount } = useOrder();
	const { address } = useAddress();
	const { wishlist } = useWishlist();

	const fullName = profile.details.fullName?.trim() || "Valued Customer";
	const nameParts = fullName.split(" ").filter(Boolean);
	const initials =
		nameParts.length > 1
			? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
			: nameParts[0]?.slice(0, 2).toUpperCase() || "ME";

	const totalOrders = getTotalOrderCount();

	// Calculate in-progress active deliveries
	const activeOrders = orders.filter(
		(order) =>
			order.status === OrderType.Status.Placed ||
			order.status === OrderType.Status.Preparing ||
			order.status === OrderType.Status.Shipped ||
			order.status === OrderType.Status.OutForDelivery,
	);
	const activeOrdersCount = activeOrders.length;

	// Determine primary address or location if available
	const primaryAddress =
		address?.find((a) => a.details.isDefault) ?? address.at(0);
	const displayCity = primaryAddress?.location.city
		? `${primaryAddress.location.city}${primaryAddress.location.streetArea ? `, ${primaryAddress.location.streetArea}` : ""}`
		: null;

	async function handleLogOut() {
		await logOut();
	}

	const statCards: StatCardProps[] = [
		{
			tab: "orders",
			title: "Total Orders",
			value: totalOrders,
			subtitle:
				totalOrders === 1
					? "1 order placed"
					: `${totalOrders} orders placed`,
			icon: <Package size={18} />,
		},
		{
			tab: "orders",
			title: "Active Orders",
			value: activeOrdersCount,
			subtitle:
				activeOrdersCount > 0
					? `${activeOrdersCount} on the way`
					: "No pending orders",
			icon: <Truck size={18} />,
			highlight: activeOrdersCount > 0,
		},
		{
			tab: "wishlist",
			title: "Wishlist",
			value: wishlist?.length || 0,
			subtitle: "Saved favorites",
			icon: <Heart size={18} />,
		},
		{
			tab: "address",
			title: "Saved Addresses",
			value: address?.length || 0,
			subtitle:
				address?.length === 1
					? "1 address saved"
					: `${address?.length || 0} addresses`,
			icon: <MapPin size={18} />,
		},
	];

	return (
		<div className="relative bg-linear-to-br from-[#0c2411] via-[#143b18] to-[#1f5825] shadow-xl p-6 sm:p-8 border border-emerald-500/20 rounded-3xl overflow-hidden text-white">
			{/* Decorative ambient background glows & pattern */}
			<div className="-top-24 -right-24 absolute bg-emerald-400/20 blur-3xl rounded-full w-80 h-80 pointer-events-none" />
			<div className="-bottom-24 -left-24 absolute bg-teal-400/15 blur-3xl rounded-full w-72 h-72 pointer-events-none" />
			<div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] opacity-[0.03] bg-size-[24px_24px] pointer-events-none" />

			<div className="z-10 relative flex lg:flex-row flex-col lg:justify-between lg:items-center gap-6">
				{/* User Profile Info */}
				<div className="flex sm:flex-row flex-col sm:items-center gap-5">
					{/* Avatar */}
					<div className="relative w-min shrink-0">
						<div className="flex justify-center items-center bg-linear-to-br from-white/25 to-white/10 shadow-emerald-950/40 shadow-inner backdrop-blur-md border border-white/30 rounded-2xl ring-4 ring-white/10 w-20 sm:w-22 h-20 sm:h-22 font-heading font-black text-white text-2xl sm:text-3xl">
							{initials}
						</div>
						<span
							className="-right-1 -bottom-1 absolute flex justify-center items-center bg-emerald-400 shadow-sm border-[#0c2411] border-2 rounded-full w-6 h-6 text-[#0c2411]"
							title="Verified Account"
						>
							<Sparkles size={12} className="stroke-[2.5]" />
						</span>
					</div>

					{/* Meta */}
					<div className="space-y-2">
						<div className="flex flex-wrap items-center gap-2.5">
							<h1 className="font-heading font-extrabold text-white text-2xl sm:text-3xl tracking-tight">
								{fullName}
							</h1>
							<span className="inline-flex items-center gap-1 bg-emerald-400/20 px-2.5 py-0.5 border border-emerald-400/30 rounded-full font-semibold text-[11px] text-emerald-200">
								Member
							</span>
						</div>

						{/* Contact Badges */}
						<div className="flex flex-wrap items-center gap-2 sm:gap-3 text-emerald-100/90 text-xs">
							{profile.details.mobileNumber && (
								<div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1 border border-white/10 rounded-lg">
									<Phone
										size={13}
										className="text-emerald-300"
									/>
									<span className="font-medium">
										{profile.details.mobileNumber}
									</span>
								</div>
							)}
							{profile.details.email && (
								<div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1 border border-white/10 rounded-lg">
									<Mail
										size={13}
										className="text-emerald-300"
									/>
									<span className="font-medium">
										{profile.details.email}
									</span>
								</div>
							)}
							{displayCity && (
								<div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1 border border-white/10 rounded-lg">
									<MapPin
										size={13}
										className="text-emerald-300"
									/>
									<span className="font-medium">
										{displayCity}
									</span>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Quick Actions */}
				<div className="flex items-center self-start sm:self-auto gap-3 pt-2 lg:pt-0 shrink-0">
					<Link
						to={AppRoutes.app.profile.page("edit")}
						className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 shadow-md hover:shadow-lg px-4 py-2.5 border border-transparent rounded-xl font-bold text-emerald-900 text-xs transition-all hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
					>
						<Pencil size={14} className="text-emerald-700" />
						<span>Edit Profile</span>
					</Link>
					<Button
						onClick={handleLogOut}
						className="inline-flex items-center gap-2 bg-white/10 hover:bg-rose-500/20 shadow-sm px-4 py-2.5 border border-white/15 hover:border-rose-400/40 rounded-xl font-bold text-white hover:text-rose-200 text-xs transition-all hover:-translate-y-0.5 active:translate-y-0 duration-200 cursor-pointer"
					>
						<LogOut size={14} />
						<span>Log Out</span>
					</Button>
				</div>
			</div>

			{/* Quick Stats Grid */}
			<div className="gap-3.5 grid grid-cols-2 lg:grid-cols-4 mt-6 pt-6 border-white/10 border-t">
				{statCards.map((card, index) => (
					<StatCard {...card} key={index} />
				))}
			</div>
		</div>
	);
}
