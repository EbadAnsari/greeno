import { AppRoute, ProfileTabs } from "@/src/routes/route";
import {
	useAddress,
	useOrder,
	useProfilePrivate,
	useWishlist,
} from "@/src/stores/index.store";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

interface HeroCardsProps {
	tab: ProfileTabs;
	title: string;
	description: string;
}

function HeroCards({ tab, title, description }: HeroCardsProps) {
	return (
		<Link
			to={AppRoute.app.profile.tab(tab)}
			className="bg-white/10 hover:bg-white/15 p-3 rounded-2xl transition-all cursor-pointer"
		>
			<p className="font-semibold text-[10px] text-emerald-200/80 uppercase tracking-wider">
				{title}
			</p>
			<p className="font-heading font-black text-white text-lg">
				{description}
			</p>
		</Link>
	);
}

export function HeroBanner() {
	const { profile, logOut } = useProfilePrivate();
	const { getTotalOrderCount } = useOrder();
	const { address } = useAddress();
	const { wishlist } = useWishlist();

	const initials =
		profile.fullName.trim().split(" ")[0][0] +
		profile.fullName.trim().split(" ").at(-1)?.[0];

	const totalOrders = getTotalOrderCount();

	const activeOrdersCount = 1;

	async function handleLogOut() {
		await logOut();
	}

	const heroCardConfigList: HeroCardsProps[] = [
		{
			title: "Total Orders",
			description: totalOrders.toString(),
			tab: "orders",
		},
		{
			title: "Active Delivery",
			description: `${activeOrdersCount} In Progress, dummy`,
			tab: "orders",
		},
		{
			title: "Wishlist Items",
			description: wishlist.size.toString(),
			tab: "wishlist",
		},
		{
			title: "Saved Locations",
			description: address?.length?.toString(),
			tab: "address",
		},
	];

	return (
		<div className="relative bg-linear-to-br from-[#122e16] via-[#1e5221] to-[#2e7d32] shadow-xl p-6 sm:p-8 rounded-3xl overflow-hidden text-white">
			{/* Decorative ambient background glow */}
			<div className="top-0 right-0 absolute bg-emerald-400/10 blur-2xl -mt-16 -mr-16 rounded-full w-64 h-64 pointer-events-none" />

			<div className="z-10 relative flex sm:flex-row flex-col sm:justify-between sm:items-center gap-5">
				<div className="flex items-center gap-4">
					<div className="relative">
						<div className="flex justify-center items-center bg-white/15 shadow-inner backdrop-blur-md border border-white/20 rounded-2xl w-16 sm:w-20 h-16 sm:h-20 font-black text-white text-2xl sm:text-3xl">
							{initials}
						</div>
						<span className="right-0 bottom-0 absolute flex justify-center items-center bg-emerald-400 border-[#122e16] border-2 rounded-full w-4 h-4" />
					</div>

					<div className="space-y-1">
						<div className="flex flex-wrap items-center gap-2">
							<h1 className="font-heading font-extrabold text-white text-xl sm:text-2xl tracking-tight">
								{profile.fullName || "Valued Customer"}
							</h1>
							<span className="inline-flex items-center gap-1 bg-amber-400/20 px-2.5 py-0.5 border border-amber-300/30 rounded-full font-bold text-[10px] text-amber-200 uppercase tracking-wider">
								<span className="text-xs material-symbols-outlined">
									verified
								</span>
								Mandi Member
							</span>
						</div>

						<div className="flex sm:flex-row flex-col sm:items-center gap-1.5 sm:gap-4 text-emerald-100/90 text-xs">
							{profile.mobileNumber && (
								<span className="flex items-center gap-1">
									<span className="text-sm material-symbols-outlined">
										call
									</span>
									{profile.mobileNumber}
								</span>
							)}
							{profile.email && (
								<span className="flex items-center gap-1">
									<span className="text-sm material-symbols-outlined">
										mail
									</span>
									{profile.email}
								</span>
							)}
							<span className="flex items-center gap-1">
								<span className="text-sm material-symbols-outlined">
									location_on
								</span>
								Nagpur, MH
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-row sm:flex-col gap-2 shrink-0">
					<Link
						to={AppRoute.app.profile.tab("edit")}
						className="inline-flex justify-center items-center gap-1.5 bg-white hover:bg-emerald-50 shadow-md px-4 py-2.5 rounded-xl font-bold text-[#2e7d32] text-xs transition-colors cursor-pointer"
					>
						<span className="text-base material-symbols-outlined">
							edit
						</span>
						<span>Edit Profile</span>
					</Link>
					<Button
						onClick={handleLogOut}
						className="inline-flex justify-center items-center gap-1.5 bg-red-500 hover:bg-red-600 px-4 py-2.5 rounded-xl font-bold text-white text-xs transition-colors cursor-pointer"
					>
						<span className="text-base material-symbols-outlined">
							logout
						</span>
						<span>Log Out</span>
					</Button>
				</div>
			</div>

			{/* Quick Stats Grid */}
			<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mt-6 pt-6 border-white/10 border-t">
				{heroCardConfigList.map((props, index) => (
					<HeroCards {...props} key={index} />
				))}
			</div>
		</div>
	);
}
