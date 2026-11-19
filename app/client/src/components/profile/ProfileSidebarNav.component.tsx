import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { AppRoutes, ProfileTabs } from "@routes";
import { BellDot, ChevronRight, Verified } from "lucide-react";
import { Link } from "react-router-dom";

export interface TabProps {
	tab: ProfileTabs;
	title: string;
	icon: IconName;
	activeTab?: boolean | undefined;
	badge?: boolean | undefined;
}

function Tab({ tab, activeTab, title, badge, icon }: TabProps) {
	return (
		<Link
			to={AppRoutes.app.profile.tab(tab)}
			className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-bold text-xs transition-all text-left cursor-pointer ${
				activeTab
					? "bg-emerald-50 text-[#2e7d32] shadow-2xs"
					: "text-gray-700 hover:bg-gray-50"
			}`}
		>
			<div className="flex items-center gap-2.5">
				<DynamicIcon name={icon} />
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

interface ProfileSidebarNavProps {
	tabs: Pick<TabProps, "badge" | "icon" | "tab" | "title">[];
	activeTab: false | ProfileTabs;
}

export function ProfileSidebarNav({ tabs, activeTab }: ProfileSidebarNavProps) {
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
				</nav>
			</div>

			{/* Mandi Fresh Guarantee Card */}
			<div className="space-y-2 bg-linear-to-br from-emerald-50 to-green-50/40 p-4 border border-emerald-100 rounded-2xl">
				<div className="flex items-center gap-2 font-bold text-[#2e7d32] text-xs">
					<Verified />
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
