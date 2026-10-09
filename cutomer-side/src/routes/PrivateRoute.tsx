import { Navigate, Outlet } from "react-router-dom";
import { useProfile } from "../stores";
import { AppRoute } from "./route";

export default function PrivateRoute() {
	const { user, profile, loading } = useProfile();
	if (loading)
		return (
			<div className="flex justify-center items-center bg-bg min-h-screen">
				<div className="border-2 border-green border-t-transparent rounded-full w-6 h-6 animate-spin" />
			</div>
		);

	if (!user) return <Navigate to={AppRoute.auth.login} />;
	if (!profile) return <Navigate to={AppRoute.auth.setup} />;

	return <Outlet />;
}
