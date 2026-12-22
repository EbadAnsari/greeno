import { useLocationTracker } from "@/src/hook/useLocationTracker.delivery";
import { deliveryAssignmentCollection } from "@services";
import { DeliveryBoyType, Profile } from "@shared/types";
import { deliveryBoyProfileCollection } from "@stores";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.layout";
import { Header } from "./Header.layout";

export function DeliveryLayout() {
	// Activate live GPS background tracking
	useLocationTracker();

	const { profile, setProfile, updateDeliveryBoyProfile } =
		useDeliveryProfile();

	const { setAssignments } = useDeliveryAssignment();

	useEffect(() => {
		const uid = profile.uid;

		updateDeliveryBoyProfile({
			presense: DeliveryBoyType.Presence.Online,
			...(!profile.aid &&
			profile.availability === DeliveryBoyType.Availability.Unavailable
				? { availability: DeliveryBoyType.Availability.Available }
				: {}),
		});

		return () => {
			updateDeliveryBoyProfile({
				presense: DeliveryBoyType.Presence.Offline,
				...(!profile.aid &&
				profile.availability === DeliveryBoyType.Availability.Available
					? {
							availability:
								DeliveryBoyType.Availability.Unavailable,
						}
					: {}),
			});
		};
	}, [profile.uid]);

	useEffect(() => {
		if (!profile.aid) {
			setAssignments(null);
			return;
		}

		const unSubAssignment = deliveryAssignmentCollection.onSnapshot(
			(doc) => {
				setAssignments(doc.data() ?? null);
			},
			deliveryAssignmentCollection.ref(profile.aid),
		);

		return () => unSubAssignment();
	}, [profile.aid]);

	return (
		<div className="flex flex-col bg-slate-50 shadow-xl mx-auto border-slate-200/60 border-x max-w-full min-h-screen">
			<Header />

			{/* Page Content */}
			<main className="flex-1 pb-20">
				<Outlet />
			</main>

			<Footer />
		</div>
	);
}
