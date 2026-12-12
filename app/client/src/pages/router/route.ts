import { Category } from "@/src/types";
import { Order } from "@shared/types";

export type ProfileTabs =
	| "address"
	| "notifications"
	| "offer"
	| "orders"
	| "wishlist"
	| "overview"
	| "edit";

export const AppRoutes = {
	public: {
		landing: "/",
		about: "/about",
		help: "/help",
		faq: "/faq",
		terms: "/terms",
		privacy: "/privacy",
	},

	landing: "/",
	about: "/about",
	help: "/help",
	faq: "/faq",
	terms: "/terms",
	privacy: "/privacy",

	app: {
		home: "/app/home",
		shop: {
			index: "/app/shop",
			category(category: Category["category"]) {
				return `${this.index}?category=${category}`;
			},
			search(query: string) {
				return `${this.index}?search=${query}`;
			},
		},
		product: {
			index: "/app/product",
			pdp(pid: string) {
				return `${this.index}/${pid}`;
			},
		},
		basket: {
			index: "/app/basket",
		},
		cart: {
			index: "/app/cart",
		},
		profile: {
			index: "/app/profile",
			tab(tab: ProfileTabs) {
				return `${this.index}/${tab}`;
			},
		},
		checkout: {
			index: "/app/checkout",
		},
	},

	auth: {
		login: "/auth/login",
		otp: "/auth/otp",
		setup: "/auth/setup",
	},

	admin: {
		dashboard: "/admin/dashboard",
		products: "/admin/products",
		orders: {
			index: "/admin/orders",
			detail(oid: Order["oid"]) {
				return `${this.index}/${oid}`;
			},
		},
		users: "/admin/users",
		profile: "/admin/profile",
		assignment: {
			index: "/admin/delivery-assignment",
			details(aid: string) {
				return `${this.index}/${aid}`;
			},
		},
		vehicle: "/admin/vehicle",
	},

	delivery: {
		index: "/delivery",
		dashboard: "/delivery/dashboard",
		orders: "/delivery/orders",
		profile: "/delivery/profile",
	},

	blocked: "/blocked",
};
