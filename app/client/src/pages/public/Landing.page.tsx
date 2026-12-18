import { AppRoutes } from "@routes";
import { Link } from "react-router-dom";

export function LandingPage() {
	return (
		<Link to={AppRoutes.app.shop.index}>
			<img
				src="Landing Page.jpeg"
				className="top-0 left-0 z-50 fixed w-dvw h-dvh"
			/>
		</Link>
	);
}
