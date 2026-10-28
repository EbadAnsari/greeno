import { cartCollection, orderCollection } from "@services";
import {
	addressCollection,
	useAddress,
	useCart,
	useOrder,
	useProfile,
	useWishlist,
	wishlistCollection,
} from "@stores";
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AppRoute } from "./route";

export default function PrivateRoute() {
	const { user, profile, loading } = useProfile();

	const { initializeAddress } = useAddress();
	const { initializeCart } = useCart();
	const { initializeOrder } = useOrder();
	const { initializeWishlist } = useWishlist();

	useEffect(() => {
		if (profile) {
			const listnersList = [
				{
					collection: addressCollection,
					initializer: initializeAddress,
				},
				{
					collection: cartCollection,
					initializer: initializeCart,
				},
				{
					collection: orderCollection,
					initializer: initializeOrder,
				},
				{
					collection: wishlistCollection,
					initializer: initializeWishlist,
				},
			];
			const unSubscribeList = listnersList.map((listner) =>
				listner.collection.onSnapshot((snapshot) =>
					listner.initializer(
						snapshot.docs.map((doc) => doc.data()) as any,
					),
				),
			);

			return () => {
				unSubscribeList.forEach((unSubscribe) => unSubscribe());
			};
		}
	}, [profile]);

	if (loading)
		return (
			<div className="flex justify-center items-center bg-bg min-h-screen">
				<div className="border-2 border-green border-t-transparent rounded-full w-6 h-6 animate-spin" />
			</div>
		);
	else if (!user) return <Navigate to={AppRoute.auth.login} />;
	else if (!profile) return <Navigate to={AppRoute.auth.setup} />;
	else if (profile.admin) return <Navigate to={AppRoute.admin.dashboard} />;

	addressCollection.subID = [profile.uid];
	cartCollection.subID = [profile.uid];
	wishlistCollection.subID = [profile.uid];

	orderCollection.constraint = orderCollection.where(
		"uid",
		"==",
		profile.uid,
	);

	return <Outlet />;
}
