import { FirestoreWrapper } from "@fb/firestore.utils";
import { Product, SubCollections, Wishlist } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { useProduct } from "./product.store";

export const wishlistCollection = new FirestoreWrapper(SubCollections.Wishlist);

interface WishlistStoreState {
	wishlist: Map<string, Wishlist>;

	toggleWishItem(product: Wishlist["product"]): Promise<void>;

	initializeWishlist(wishlist: Wishlist[]): void;

	clearWishlist(): Promise<void>;

	isInWishlist(pid: string): boolean;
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
		wishlist: new Map(),
		uid: null,

		initializeWishlist(wishlist) {
			const { productMap } = useProduct.getState();
			if (productMap.size)
				set({
					wishlist: new Map(
						wishlist.map((wishItem) => [wishItem.pid, wishItem]),
					),
				});
		},

		async toggleWishItem(product) {
			const { wishlist } = get();

			if (wishlist.get(product.pid)) {
				const wishItem = createWishItem(product);
				await wishlistCollection.setDoc(product.pid, wishItem);
				wishlist.set(wishItem.pid, wishItem);
			} else {
				await wishlistCollection.deleteDoc(product.pid);
				wishlist.delete(product.pid);
			}

			set({ wishlist: { ...wishlist } });
		},

		async clearWishlist() {
			const { wishlist } = get();
			await wishlistCollection.deleteDocs(Object.keys(wishlist));
			set({ wishlist: new Map() });
		},

		isInWishlist(pid) {
			return Boolean(get().wishlist.get(pid));
		},

		getWishlistCount() {
			return Object.keys(get().wishlist).length;
		},

		getProductByID(pid) {
			return get().wishlist.get(pid) ?? null;
		},
	};
});
