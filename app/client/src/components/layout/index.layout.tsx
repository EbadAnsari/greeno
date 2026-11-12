import { create } from "zustand";
import { AdminLayout } from "./admin/Admin.layout";
import { ClientLayout } from "./client/Client.layout";
import { DeliveryLayout } from "./delivery/Delivery.layout";
import { PublicLayout } from "./Public.layout";

interface LayoutStore {
	title: string;
	sideBar: boolean;

	setTitle(title: string): void;
	toggleSideBar(sideBar?: boolean): void;
}

export const useLayout = create<LayoutStore>((set, get) => ({
	title: "",
	sideBar: false,

	setTitle(title) {
		set({ title });
	},
	toggleSideBar(sideBar) {
		set({
			sideBar:
				sideBar && typeof sideBar === "boolean"
					? sideBar
					: !get().sideBar,
		});
	},
}));

export namespace Layout {
	export const Client = ClientLayout;
	export const Admin = AdminLayout;
	export const Delivery = DeliveryLayout;
	export const Public = PublicLayout;
}
