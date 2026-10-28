import { Category } from "../types";

export type ProfileTabs =
	| "address"
	| "notifications"
	| "offer"
	| "orders"
	| "wishlist"
	| "help"
	| "about"
	| "terms"
	| "edit";

export const AppRoute = {
	landing: "/",
	about: "/about",
	help: "/help",
	faq: "/faq",
	terms: "/terms",
	privacy: "/privacy",

	auth: {
		login: "/auth/login",
		otp: "/auth/otp",
		setup: "/auth/setup",
	},

	admin: {
		dashboard: "/admin/dashboard",
	},

	blocked: "/blocked",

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
		cart: {
			index: "/app/cart",
		},
		profile: {
			index: "/app/profile",
			tab(tab: ProfileTabs) {
				return `${this.index}/${tab}`;
			},
		},
	},
};
