import { wishlistCollection } from "@/src/services/Wishlist.service";
import { addressCollection, cartCollection, orderCollection } from "@services";
import {
	productCollection,
	useAddress,
	useCart,
	useClientProfile,
	useOrder,
	useProduct,
	useWishlist,
} from "@stores/client";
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
	const { initializeProducts } = useProduct();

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
			const unSubProducts = productCollection.onSnapshot((snapshot) =>
				initializeProducts(snapshot.docs.map((doc) => doc.data())),
			);

			return () => {
				unSubAddress();
				unSubCart();
				unSubOrder();
				unSubWishlist();
				unSubProducts();
				orderCollection.constraint = null;
			};
		}
	}, [profile]);

	return (
		<div className="bg-[#fcfcfc] min-h-screen font-sans text-[#1d1d1f] antialiased">
			<Header />

			{/* Main Routed Page Content with UI/UX Standard Responsive Margins */}
			<main className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-24 pb-14 w-full max-w-7xl transition-all">
				<Outlet />
			</main>

			<Footer />

			{/* Floating Bottom Navigation */}
			{/* <BottomNav onOpenAiExpert={onOpenAiExpert} /> */}
		</div>
	);
}
