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
	index: "/",
	privacyPolicy: "/privacy-policy",
	terms: "/terms-and-conditions",

	auth: {
		login: "/auth/login",
		otp: "/auth/otp",
		setup: "/auth/setup",
	},
	blocked: "/blocked",

	app: {
		home: "/app/home",
		shop: {
			index: "/app/shop",
			category(category: string) {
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
