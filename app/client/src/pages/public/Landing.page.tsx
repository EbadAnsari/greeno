import { AppRoutes } from "@routes";
import { Link } from "react-router-dom";

export function LandingPage() {
	return (
		<Link
			to={AppRoutes.app.shop.index}
			className="top-0 left-0 z-50 fixed bg-white w-dvw h-dvh"
		>
			<img
				src="Landing Page.jpeg"
				className="mx-auto h-dvh aspect-9/16"
			/>
		</Link>
	);
}
