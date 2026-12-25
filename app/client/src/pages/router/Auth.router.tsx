import { GenericLoading } from "@components/lazy/GenericLoading.component";
import { Profile } from "@shared/types";
import { useProfile } from "@stores";
import { Navigate, Outlet } from "react-router-dom";
import { AppRoutes } from "./route";

export default function AuthRouter() {
	const { profile, loading } = useProfile();

	if (loading) return <GenericLoading />;
	else if (!profile) return <Outlet />;

	return {
		[Profile.Role.Admin]: (
			<Navigate to={AppRoutes.admin.dashboard} replace />
		),
		[Profile.Role.DeliveryBoy]: (
			<Navigate to={AppRoutes.delivery.dashboard} replace />
		),
		[Profile.Role.User]: <Navigate to={AppRoutes.app.shop.index} replace />,
	}[profile.role];
}
