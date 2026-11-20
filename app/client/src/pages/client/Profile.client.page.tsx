import { DynamicIcon } from "@components/icons/DynamicIcon";
import {
	ProfileHeroBanner,
	ProfileSidebarNav,
	TabProps,
} from "@components/profile";
import { ProfileTabs } from "@routes";
import { Outlet, useLocation } from "react-router-dom";

export function ProfileLayout() {
	const { pathname } = useLocation();
	const activeTab = pathname.split("/")[3] as ProfileTabs;

	const tabs: TabProps[] = [
		{ tab: "edit", title: "Personal Info", icon: "user-round-pen" },
		{ tab: "orders", title: "My Orders", icon: "package" },
		{ tab: "address", title: "Address", icon: "map-pin" },
		{ tab: "wishlist", title: "Wishlist", icon: "heart" },
		{ tab: "offer", title: "Offers & Voucher", icon: "ticket-percent" },
		{ tab: "notifications", title: "Notifications", icon: "bell" },
	];
	const tab = tabs.find((tab) => tab.tab === activeTab);
	const title = tab?.title ?? "User Profile";
	const icon = tab?.icon ?? "user";

	return (
		<div className="space-y-6 mx-auto">
			<ProfileHeroBanner />

			<div className="gap-6 grid grid-cols-1 md:grid-cols-12">
				<ProfileSidebarNav tabs={tabs} activeTab={activeTab} />

				<main className="md:col-span-8 lg:col-span-9">
					<div className="bg-white shadow-xs p-5 sm:p-7 border border-gray-100 rounded-3xl min-h-max">
						<div className="space-y-3">
							{/* Section Title */}
							{/* <div className="flex justify-between items-center pb-4 border-gray-100 border-b"> */}
							<div className="flex items-center gap-2 pb-3 border-gray-100 border-b">
								<DynamicIcon name={icon} size={20} />
								<h2 className="font-heading font-black text-gray-900 text-lg">
									{title}
								</h2>
							</div>
							{/* </div> */}
							<Outlet />
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}
