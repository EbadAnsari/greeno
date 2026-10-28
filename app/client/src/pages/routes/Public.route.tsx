import { Navigate, Outlet } from "react-router-dom";
import { useProfile } from "../../stores/index.store";
import { AppRoute } from "./route";

export default function PublicRoute() {
	const { profile } = useProfile();
	if (profile) return <Navigate to={AppRoute.app.home} />;
	return <Outlet />;
}
