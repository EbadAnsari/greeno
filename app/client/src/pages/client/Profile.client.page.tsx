import { IconName } from "@components/icons/DynamicIcon";
import {
	ProfileAccountCard,
	ProfileFooterActions,
	ProfileMenuItem,
	ProfileMenuSection,
	ProfileOfferBanner,
	ProfileQuickActionItem,
	ProfileQuickActions,
	ProfileSubpageShell,
	ProfileTopBar,
} from "@components/profile/account";
import { ModalType, NotificationPreferencesModal, useModal } from "@modal";
import { AppRoutes, ProfileTabs } from "@routes";
import { usePage } from "@stores";
import { useClientProfile } from "@stores/client";
import { Settings, ShoppingCart } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate, useOutlet } from "react-router-dom";

const SUBPAGE_META: Record<
	Exclude<ProfileTabs, "overview">,
	{ title: string; icon: IconName }
> = {
	edit: { title: "Personal Info", icon: "user-round-pen" },
	orders: { title: "My Orders", icon: "package" },
	address: { title: "Addresses", icon: "map-pin" },
	wishlist: { title: "Wishlist", icon: "heart" },
	offer: { title: "Offers & Coupons", icon: "ticket-percent" },
	notifications: { title: "Notifications", icon: "bell" },
};

export default function ProfilePage() {
	const navigate = useNavigate();
	const outlet = useOutlet();
	const { pathname } = useLocation();
	const { profile, logOut } = useClientProfile();
	const { modal } = useModal();
	const { setTitle } = usePage();

	const activeTab = pathname.split("/")[3] as
		| Exclude<ProfileTabs, "overview">
		| undefined;
	const activeSubpage = activeTab ? SUBPAGE_META[activeTab] : undefined;

	useEffect(() => {
		setTitle(activeSubpage ? activeSubpage.title : "My Account");
	}, [activeSubpage, setTitle]);

	if (outlet) {
		return (
			<ProfileSubpageShell
				title={activeSubpage?.title ?? "My Account"}
				icon={activeSubpage?.icon ?? "user"}
				onBack={() => navigate(AppRoutes.app.profile.index)}
			>
				{outlet}
			</ProfileSubpageShell>
		);
	}

	function openInfoModal(title: string, description: string, icon: IconName) {
		modal({
			type: ModalType.Alert,
			title,
			description,
			icon,
			variant: "primary",
			successButtonLabel: "Close",
		});
	}

	const quickActions: ProfileQuickActionItem[] = [
		{
			id: "orders",
			label: "My Orders",
			icon: "package",
			to: AppRoutes.app.profile.page("orders"),
		},
		{
			id: "wishlist",
			label: "Wishlist",
			icon: "heart",
			to: AppRoutes.app.profile.page("wishlist"),
		},
		{
			id: "addresses",
			label: "Addresses",
			icon: "map-pin",
			to: AppRoutes.app.profile.page("address"),
		},
		{
			id: "payments",
			label: "Payments",
			icon: "credit-card",
			onClick: () =>
				openInfoModal(
					"Payments",
					"UPI Instant Payment (GPay, PhonePe, Paytm, BHIM) and Cash on Delivery (COD) are supported at checkout.",
					"credit-card",
				),
		},
	];

	const shoppingItems: ProfileMenuItem[] = [
		{
			id: "bookings",
			title: "My Bookings",
			subtitle: "Catering & Family Events",
			icon: "calendar-check",
			onClick: () =>
				openInfoModal(
					"My Bookings",
					"This section is ready for integration with the greenO app.",
					"calendar-check",
				),
		},
		{
			id: "buy-again",
			title: "Buy Again",
			subtitle: "Shop your previous purchases",
			icon: "refresh-cw",
			to: AppRoutes.app.profile.page("orders"),
		},
		{
			id: "invoices-refunds",
			title: "Invoices & Refunds",
			subtitle: "View bills, download invoices & track refunds",
			icon: "file-text",
			to: AppRoutes.app.profile.page("orders"),
		},
	];

	const settingsItems: ProfileMenuItem[] = [
		{
			id: "notification-preferences",
			title: "Notification Preferences",
			icon: "bell",
			onClick: () =>
				modal({
					type: ModalType.Modal,
					name: <NotificationPreferencesModal />,
				}),
		},
		{
			id: "help-support",
			title: "Help & Support",
			icon: "headset",
			to: AppRoutes.public.help,
		},
		{
			id: "privacy-account",
			title: "Privacy & Account Settings",
			icon: "shield-check",
			to: AppRoutes.public.privacy,
		},
		{
			id: "about",
			title: "About greenO",
			icon: "info",
			onClick: () =>
				openInfoModal(
					"About greenO",
					"greenO • App version 1.0 • Freshness delivered to your doorstep.",
					"info",
				),
		},
	];

	const fullName = profile.details.fullName?.trim() || "Valued Customer";
	const phone = profile.details.mobileNumber?.trim() || undefined;
	const email = profile.details.email?.trim() || undefined;

	return (
		<div className="mx-auto pt-1 sm:pt-2 pb-8 w-full max-w-162.5 md:max-w-4xl lg:max-w-6xl">
			<div className="flex flex-col gap-3.5 md:gap-5 lg:gap-6 lg:grid lg:grid-cols-12">
				<div className="lg:col-span-12">
					<ProfileTopBar
						onNotificationsClick={() =>
							navigate(
								AppRoutes.app.profile.page("notifications"),
							)
						}
					/>
				</div>

				<div className="lg:col-span-7">
					<ProfileAccountCard
						fullName={fullName}
						phone={phone}
						email={email}
						editPage={AppRoutes.app.profile.page("edit")}
					/>
				</div>

				<div className="lg:col-span-5">
					<ProfileQuickActions items={quickActions} />
				</div>

				<div className="flex flex-col lg:order-1 lg:col-span-7">
					<ProfileMenuSection
						title="Shopping & Services"
						icon={ShoppingCart}
						items={shoppingItems}
						variant="tiled"
					/>
				</div>

				<div className="lg:order-3 lg:col-span-12">
					<ProfileOfferBanner
						onExplore={() =>
							navigate(AppRoutes.app.profile.page("offer"))
						}
					/>
				</div>

				<div className="flex flex-col lg:order-2 lg:col-span-5">
					<ProfileMenuSection
						title="Settings & Support"
						icon={Settings}
						items={settingsItems}
						variant="compact"
					/>
				</div>

				<div className="lg:order-4 lg:col-span-12">
					<ProfileFooterActions />
				</div>
			</div>
		</div>
	);
}
