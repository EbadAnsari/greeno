import { useProfile } from "@stores/client";
import { Navigate, Outlet } from "react-router-dom";
import { AppRoutes } from "./route";

export default function AuthRouter() {
	const { profile, user } = useProfile();
	if (profile) return <Navigate to={AppRoutes.app.home} replace />;
	return <Outlet />;
}
