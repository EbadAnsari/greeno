import { Order, ProductsType } from "@shared/types";

export type ProfileTabs =
	| "address"
	| "notifications"
	| "offer"
	| "orders"
	| "wishlist"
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
		categories: {
			index: "/app/categories",
			category(category: ProductsType.Category["type"]): string {
				return `${this.index}/${category}`;
			},
		},
		shop: {
			index: "/app/shop",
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
			address: {
				index: "/app/profile/address",
				add() {
					return `${this.index}/edit`;
				},
				edit(aid?: string) {
					return `${this.add()}/${aid ?? ""}`;
				},
			},
			page(tab: ProfileTabs) {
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
