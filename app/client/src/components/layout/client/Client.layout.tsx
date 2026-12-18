import { wishlistCollection } from "@/src/services/Wishlist.service";
import { BottomNav } from "@components/BottomNav";
import { addressCollection, cartCollection, orderCollection } from "@services";
import {
	useAddress,
	useCart,
	useClientProfile,
	useOrder,
	useProduct,
	useWishlist,
} from "@stores/client";
import { fetchProducts } from "@utils/fetchProducts";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

export function ClientLayout() {
	const { profile } = useClientProfile();

	const { initializeAddress } = useAddress();
	const { initializeCart } = useCart();
	const { initializeOrder } = useOrder();
	const { initializeWishlist } = useWishlist();
	const { initializeProducts, categoryMeta } = useProduct();

	useEffect(() => {
		if (profile) {
			const unSubAddress = addressCollection.onSnapshot(
				(snapshot) =>
					initializeAddress(snapshot.docs.map((doc) => doc.data())),
				addressCollection.query(
					addressCollection.orderBy("details.isDefault", "desc"),
				),
			);
			const unSubCart = cartCollection.onSnapshot(
				(snapshot) =>
					initializeCart(snapshot.docs.map((doc) => doc.data())),
				cartCollection.query(
					cartCollection.orderBy("createdAt", "desc"),
				),
			);
			const unSubOrder = orderCollection.onSnapshot(
				(snapshot) =>
					initializeOrder(snapshot.docs.map((doc) => doc.data())),
				orderCollection.query(
					orderCollection.orderBy("createdAt", "desc"),
				),
			);
			const unSubWishlist = wishlistCollection.onSnapshot(
				(snapshot) =>
					initializeWishlist(snapshot.docs.map((doc) => doc.data())),
				wishlistCollection.query(
					wishlistCollection.orderBy("createdAt", "desc"),
				),
			);

			fetchProducts(categoryMeta).then((result) =>
				initializeProducts(result),
			);

			return () => {
				unSubAddress();
				unSubCart();
				unSubOrder();
				unSubWishlist();
				orderCollection.constraint = null;
			};
		}
	}, [profile]);

	return (
		<div className="bg-[#fcfcfc] pb-24 md:pb-0 min-h-screen font-sans text-[#1d1d1f] antialiased">
			<Header />

			{/* Main Routed Page Content with UI/UX Standard Responsive Margins */}
			<main className="mx-auto px-4 sm:px-6 md:px-8 pt-20 md:pt-24 pb-6 w-full max-w-7xl transition-all">
				<Outlet />
			</main>

			<Footer />

			{/* Floating Bottom Navigation */}
			<BottomNav />
		</div>
	);
}
