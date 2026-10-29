import {
	useAdminOrder,
	useAdminProduct,
	useAdminUser,
} from "@/src/stores/admin/admin.store";
import { Layout } from "@components/layout/index.layout";
import { AppRoutes } from "@routes";
import { orderCollection } from "@services";
import {
	productCollection,
	profileCollection,
	useProfile,
} from "@stores/client";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";

export default function AdminRouter() {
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

	if (loading)
		return (
			<div className="flex justify-center items-center bg-background min-h-screen">
				<div className="border-2 border-emerald-500 border-t-transparent rounded-full w-8 h-8 animate-spin" />
			</div>
		);
	else if (!user) return <Navigate to={AppRoutes.auth.login} replace />;
	else if (!profile) return <Navigate to={AppRoutes.auth.setup} replace />;
	else if (profile.isBlocked)
		return <Navigate to={AppRoutes.blocked} replace />;
	// if (!profile.admin) return <Navigate to={AppRoute.app.home} replace />;

	return <Layout.Admin />;
}
