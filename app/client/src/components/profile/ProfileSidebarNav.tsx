import { AppRoute, ProfileTabs } from "@/src/routes/route";
import { BellDot, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { DynamicIcon, IconName } from "../icons/DynamicIcon";

interface TabProps {
	tab: ProfileTabs | "root";
	title: string;
	icon: IconName;
	activeTab?: boolean | undefined;
	badge?: boolean | undefined;
}

function Tab({ tab, activeTab, title, badge, icon }: TabProps) {
	return (
		<Link
			to={
				tab === "root"
					? AppRoute.app.profile.index
					: AppRoute.app.profile.tab(tab)
			}
			className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-bold text-xs transition-all text-left cursor-pointer ${
				activeTab
					? "bg-emerald-50 text-[#2e7d32] shadow-2xs"
					: "text-gray-700 hover:bg-gray-50"
			}`}
		>
			<div className="flex items-center gap-2.5">
				<DynamicIcon iconName={icon} />
				<span>{title}</span>
			</div>
			{badge ? (
				<BellDot className="stroke-amber-400" size={18} />
			) : (
				<ChevronRight className="stroke-gray-400" size={22} />
			)}
		</Link>
	);
}

export function ProfileSidebarNav() {
	const { pathname } = useLocation();
	const activeTab =
		pathname.startsWith(AppRoute.app.profile.index) &&
		(pathname.split("/")[3] as ProfileTabs);

	const tabs: TabProps[] = [
		{ tab: "root", title: "Overview", icon: "LayoutDashboard" },
		{ tab: "edit", title: "Personal Info", icon: "UserRoundPen" },
		{ tab: "orders", title: "My Orders", icon: "Package" },
		{ tab: "address", title: "Address", icon: "MapPin" },
		{ tab: "wishlist", title: "Wishlist", icon: "Heart" },
		{ tab: "offer", title: "Offers & Voucher", icon: "TicketPercent" },
		{ tab: "notifications", title: "Notifications", icon: "Bell" },
	];

	return (
		<aside className="space-y-3 md:col-span-4 lg:col-span-3">
			<div className="bg-white shadow-xs p-3 border border-gray-100 rounded-2xl">
				<p className="px-3 py-2 font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
					Account Navigation
				</p>

				<nav className="space-y-1">
					{tabs.map((props, index) => (
						<Tab
							key={index}
							{...props}
							activeTab={activeTab === props.tab}
						/>
					))}

					<div className="my-2 border-gray-100 border-t" />

					<p className="px-3 pt-1 pb-1 font-extrabold text-[10px] text-gray-400 uppercase tracking-widest">
						Support & Legal
					</p>

					<Tab
						tab="help"
						title="Help & FAQs"
						icon="CircleQuestionMark"
					/>
					<Tab tab="about" title="About Upgrade Mandi" icon="Info" />
					<Tab tab="terms" title="Terms & Privacy" icon="Shield" />
				</nav>
			</div>

			{/* Mandi Fresh Guarantee Card */}
			<div className="space-y-2 bg-linear-to-br from-emerald-50 to-green-50/40 p-4 border border-emerald-100 rounded-2xl">
				<div className="flex items-center gap-2 font-bold text-[#2e7d32] text-xs">
					<span className="text-base material-symbols-outlined">
						verified
					</span>
					<span>15-Hour Harvest Promise</span>
				</div>
				<p className="font-medium text-[11px] text-gray-600 leading-relaxed">
					Delivered fresh to your doorstep in Nagpur directly from
					local organic partner farms by 9 AM.
				</p>
			</div>
		</aside>
	);
}
