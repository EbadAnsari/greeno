import { Layout } from "@components/layout/index.layout";
import { GenericLoading } from "@components/lazy/GenericLoading.component";
import { AppRoutes } from "@routes";
import { orderCollection } from "@services";
import { Profile } from "@shared/types";
import { profileCollection, useProfile } from "@stores";
import { useAdminOrder, useAdminProduct, useAdminUser } from "@stores/admin";
import { productCollection } from "@stores/client";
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

	if (loading) return <GenericLoading />;
	else if (!user) return <Navigate to={AppRoutes.auth.login} replace />;
	else if (!profile) return <Navigate to={AppRoutes.auth.setup} replace />;
	else if (profile.details.isBlocked)
		return <Navigate to={AppRoutes.blocked} replace />;
	else if (profile.role === Profile.Role.User)
		return <Navigate to={AppRoutes.app.home} replace />;
	else if (profile.role === Profile.Role.DeliveryBoy)
		return <Navigate to={AppRoutes.delivery.dashboard} replace />;

	orderCollection.constraint = null;

	return <Layout.Admin />;
}
