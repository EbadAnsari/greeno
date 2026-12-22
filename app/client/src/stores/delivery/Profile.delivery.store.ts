import {
	Collections,
	DeliveryBoyProfile,
	DeliveryBoyType,
	Profile,
	UpdateData,
} from "@shared/types";
import { deliveryBoyProfileCollection, useProfile } from "../Profile.store";

export function useDeliveryProfile() {
	const { user, profile, loading, logOut, setProfile } =
		useProfile<Collections.DeliveryBoyProfile>();

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.DeliveryBoy)
		throw new Error("Hook only for DeliveryBoy Profile");

	function toggleDutyStatus() {
		if (!profile) return;
		const isGoingOnline =
			profile.presense !== DeliveryBoyType.Presence.Online;

		const update: UpdateData<DeliveryBoyProfile> = {
			presense: isGoingOnline
				? DeliveryBoyType.Presence.Online
				: DeliveryBoyType.Presence.Offline,
		};

		if (
			isGoingOnline &&
			profile.availability === DeliveryBoyType.Availability.Unavailable
		) {
			update.availability = DeliveryBoyType.Availability.Available;
		} else if (
			!isGoingOnline &&
			profile.availability === DeliveryBoyType.Availability.Available
		) {
			update.availability = DeliveryBoyType.Availability.Unavailable;
		}

		return updateDeliveryBoyProfile(update);
	}

	async function updateDeliveryBoyProfile(
		deliveryBoyProfile: UpdateData<DeliveryBoyProfile>,
	) {
		if (!user) return;
		const targetUid = user.uid;
		await deliveryBoyProfileCollection.updateDoc(
			targetUid,
			deliveryBoyProfile,
		);
	}

	return {
		user,
		profile,
		loading,

		setProfile,
		logOut,
		toggleDutyStatus,
		updateDeliveryBoyProfile,
	};
}
