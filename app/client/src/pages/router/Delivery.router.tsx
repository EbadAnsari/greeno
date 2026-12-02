import { Layout } from "@components/layout/index.layout";
import { GenericLoading } from "@components/lazy/GenericLoading.component";
import { AppRoutes } from "@routes";
import { deliveryAssignmentCollection, orderCollection } from "@services";
import { Profile } from "@shared/types";
import { useProfile } from "@stores";
import { deliveryBoyProfileCollection } from "@stores/delivery";
import { documentId } from "firebase/firestore";
import { Navigate } from "react-router-dom";

export default function DeliveryRouter() {
	const { user, profile, loading } = useProfile();

	if (loading) return <GenericLoading />;
	else if (!user) return <Navigate to={AppRoutes.auth.login} replace />;
	else if (!profile) return <Navigate to={AppRoutes.auth.setup} replace />;
	else if (profile.details.isBlocked)
		return <Navigate to={AppRoutes.blocked} replace />;
	else if (profile.role === Profile.Role.User)
		return <Navigate to={AppRoutes.app.home} replace />;
	else if (profile.role === Profile.Role.Admin)
		return <Navigate to={AppRoutes.admin.dashboard} replace />;

	deliveryBoyProfileCollection.constraint =
		deliveryBoyProfileCollection.where(documentId(), "==", profile.uid);

	deliveryAssignmentCollection.constraint =
		deliveryAssignmentCollection.where(
			"deliveryBoy.uid",
			"==",
			profile.uid,
		);

	orderCollection.constraint = null;

	return <Layout.Delivery />;
}
