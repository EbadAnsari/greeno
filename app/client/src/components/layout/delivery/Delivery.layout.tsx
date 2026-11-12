import { useLocationTracker } from "@/src/services/location-tracker.delivery";
import { OTPModal } from "@components/modal/delivery/OTPModal.delivery.modal";
import { useModal } from "@modal";
import { deliveryAssignmentCollection, orderCollection } from "@services";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

export function DeliveryLayout() {
	// Activate live GPS background tracking
	useLocationTracker();

	orderCollection.constraint = undefined;

	const { loading } = useDeliveryProfile();

	const { initModal } = useModal();

	const { setAssignments } = useDeliveryAssignment();

	useEffect(() => {
		initModal({ otp: OTPModal });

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
