import { Layout } from "@components/layout/index.layout";
import { GenericLoading } from "@components/lazy/GenericLoading.component";
import { AppRoutes } from "@routes";
import { addressCollection, cartCollection, orderCollection } from "@services";
import { Profile } from "@shared/types";
import { useProfile } from "@stores";
import { wishlistCollection } from "@stores/client";
import { Navigate } from "react-router-dom";

export default function ClientRouter() {
	const { user, profile, loading } = useProfile();

	if (loading) return <GenericLoading />;
	else if (!user) return <Navigate to={AppRoutes.auth.login} replace />;
	else if (!profile) return <Navigate to={AppRoutes.auth.setup} replace />;
	else if (profile.type === Profile.Type.Admin)
		return <Navigate to={AppRoutes.admin.dashboard} replace />;
	else if (profile.type === Profile.Type.DeliveryBoy)
		return <Navigate to={AppRoutes.delivery.index} replace />;

	addressCollection.subID = [profile.uid];
	cartCollection.subID = [profile.uid];
	wishlistCollection.subID = [profile.uid];

	orderCollection.constraint = orderCollection.where(
		"uid",
		"==",
		profile.uid,
	);

	return <Layout.Client />;
}
