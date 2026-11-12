import { Layout } from "@components/layout/index.layout";
import { AppRoutes } from "@routes";
import { Profile } from "@shared/types";
import { useProfile } from "@stores";
import { Navigate } from "react-router-dom";

export default function PublicRouter() {
	const { profile } = useProfile();
	console.log(profile?.role);
	if (profile && profile.role === Profile.Role.Admin)
		return <Navigate to={AppRoutes.admin.dashboard} />;
	else if (profile && profile.role === Profile.Role.DeliveryBoy)
		return <Navigate to={AppRoutes.delivery.dashboard} />;
	return <Layout.Public />;
}
