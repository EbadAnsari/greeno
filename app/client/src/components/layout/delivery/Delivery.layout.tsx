import { useLocationTracker } from "@/src/services/location-tracker.delivery";
import { deliveryAssignmentCollection } from "@services";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

export function DeliveryLayout() {
	// Activate live GPS background tracking
	useLocationTracker();

	const { loading } = useDeliveryProfile();

	const { setAssignments } = useDeliveryAssignment();

	useEffect(() => {
		return deliveryAssignmentCollection.onSnapshot((snapsnot) => {
			setAssignments(snapsnot.docs.map((doc) => doc.data()));
		});
	}, [loading]);

	return (
		<div className="flex flex-col bg-slate-50 shadow-xl mx-auto border-slate-200/60 border-x max-w-md min-h-screen">
			<Header />

			{/* Page Content */}
			<main className="flex-1 pb-20">
				<Outlet />
			</main>

			<Footer />
		</div>
	);
}
