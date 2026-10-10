import { DocID, Wishlist } from "@shared/types";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { profileCollection, useProfile } from "./useProfile.store";

interface WishlistStoreState {
	wishlist: Wishlist[];
	uid: DocID | null;

	setWishlist(wishlist: Wishlist[]): Promise<void>;
	addToWishlist(product: Wishlist["product"]): Promise<void>;
	removeFromWishlist(pid: string): Promise<void>;
	toggleWishlist(product: Wishlist["product"]): Promise<void>;
	clearWishlist(): Promise<void>;

	isInWishlist(pid: string): boolean;
	getWishlistCount(): number;
	getProductByID(pid: string): Wishlist | null;
}

export const useWishlist = create<WishlistStoreState>((set, get) => {
	return {
		wishlist: [],
		uid: null,

		async setWishlist(wishlist) {
			const { uid } = get();
			if (!uid) return;
			set({ wishlist: [...wishlist] });
			await profileCollection.updateDoc(uid, { wishlist });
		},

		async addToWishlist(product) {
			const { uid, wishlist } = get();
			if (!uid) return;

			const isExisting = wishlist.some(
				(item) => item.product.pid === product.pid,
			);
			if (isExisting) return;

			const wishlistItem: Wishlist = {
				product: product,
				addedAt: serverTimestamp(),
			};

			const nextWishlist = [...wishlist, wishlistItem];

			await profileCollection.updateDoc(uid, {
				wishlist: nextWishlist,
			});

			set({ wishlist: nextWishlist });
		},

		async removeFromWishlist(pid) {
			const { uid, wishlist } = get();
			if (!uid) return;

			const nextWishlist = wishlist.filter(
				(item) => item.product.pid !== pid,
			);

			await profileCollection.updateDoc(uid, {
				wishlist: nextWishlist,
			});

			set({ wishlist: nextWishlist });
		},

		async toggleWishlist(product) {
			const { isInWishlist, addToWishlist, removeFromWishlist } = get();
			if (isInWishlist(product.pid))
				await removeFromWishlist(product.pid);
			else await addToWishlist(product);
		},

		async clearWishlist() {
			const { uid } = get();
			if (!uid) return;

			await profileCollection.updateDoc(uid, {
				wishlist: [],
			});

			set({ wishlist: [] });
		},

		isInWishlist(pid) {
			return get().wishlist.some((item) => item.product.pid === pid);
		},

		getWishlistCount() {
			return get().wishlist.length;
		},

		getProductByID(pid) {
			return (
				get().wishlist.find((item) => item.product.pid === pid) || null
			);
		},
	};
});

useProfile.subscribe(({ profile }) => {
	if (!profile?.uid) return;
	useWishlist.setState({
		uid: profile.uid,
		wishlist: profile.wishlist || [],
	});
});
