import {
	wishlistCollection,
	WishlistService,
} from "@/src/services/Wishlist.service";
import { Product, Wishlist } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";

interface WishlistStoreState {
	wishlist: Wishlist[];

	toggleWishItem(product: Wishlist["product"]): Promise<void>;

	initializeWishlist(wishlist: Wishlist[]): void;

	clearWishlist(): Promise<void>;

	isInWishlist(pid: Wishlist["pid"]): boolean;
	getWishlistCount(): number;
	getProductByID(pid: string): Wishlist | null;
}

export const useWishlist = create<WishlistStoreState>((set, get) => {
	const createWishItem = (product: Product): Wishlist => ({
		createdAt: serverTimestamp(),
		pid: product.pid,
		product,
	});

	return {
		wishlist: [],
		uid: null,

		initializeWishlist(wishlist) {
			set({
				wishlist,
			});
		},

		async toggleWishItem(product) {
			const { wishlist } = get();

			const updatedWishList = wishlist.filter(
				({ pid }) => product.pid !== pid,
			);

			if (updatedWishList.length !== wishlist.length) {
				set({ wishlist: updatedWishList });
				await WishlistService.remove(product.pid);
			} else {
				const wishItem = createWishItem(product);
				updatedWishList.unshift(wishItem);
				await WishlistService.add(product.pid, wishItem);
			}
			set({ wishlist: updatedWishList });
		},

		async clearWishlist() {
			const { wishlist } = get();
			set({ wishlist: [] });
			await wishlistCollection.deleteDocs(Object.keys(wishlist));
		},

		isInWishlist(pid) {
			return Boolean(get().wishlist.find((item) => item.pid === pid));
		},

		getWishlistCount() {
			return Object.keys(get().wishlist).length;
		},

		getProductByID(pid) {
			return get().wishlist.find((item) => item.pid === pid) ?? null;
		},
	};
});
