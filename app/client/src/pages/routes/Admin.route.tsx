import { orderCollection } from "@services";
import { useAdminOrder, useAdminProduct, useAdminUser } from "@stores/admin";
import {
	productCollection,
	profileCollection,
	useProfile,
} from "@stores/client";
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AppRoute } from "./route";

export default function AdminRoute() {
	const { user, profile, loading } = useProfile();

	const { initProduct } = useAdminProduct();
	const { initProfile } = useAdminUser();
	const { initOrder } = useAdminOrder();

	useEffect(() => {
		const unSubProduct = productCollection.onSnapshot((snapshot) => {
			initProduct(snapshot.docs.map((doc) => doc.data()));
		});

		const unSubProfile = profileCollection.onSnapshot((snapshot) => {
			initProfile(snapshot.docs.map((doc) => doc.data()));
		});

		const unSubOrder = orderCollection.onSnapshot((snapshot) => {
			initOrder(snapshot.docs.map((doc) => doc.data()));
		});

		return () => {
			unSubProduct();
			unSubProfile();
			unSubOrder();
		};
	}, []);

	if (loading) {
		return (
			<div className="flex justify-center items-center bg-background min-h-screen">
				<div className="border-2 border-emerald-500 border-t-transparent rounded-full w-8 h-8 animate-spin" />
			</div>
		);
	}

	if (!user) return <Navigate to={AppRoute.auth.login} replace />;
	if (!profile) return <Navigate to={AppRoute.auth.setup} replace />;
	if (profile.isBlocked) return <Navigate to={AppRoute.blocked} replace />;
	// if (!profile.admin) return <Navigate to={AppRoute.app.home} replace />;

	return <Outlet />;
}
