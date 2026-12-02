import { FirestoreWrapper } from "@services";
import {
	Collections,
	DeliveryBoyProfile,
	DeliveryBoyType,
	Profile,
	UpdateData,
} from "@shared/types";
import { useEffect } from "react";
import { useProfile } from "../Profile.store";

export const deliveryBoyProfileCollection = new FirestoreWrapper(
	Collections.DeliveryBoyProfile,
);

export function useDeliveryProfile() {
	const { user, profile, loading, logOut, setProfile } =
		useProfile<Collections.DeliveryBoyProfile>();

	useEffect(() => {
		if (profile)
			return deliveryBoyProfileCollection.onSnapshot((snapshot) => {
				const profile = snapshot.data();
				setProfile(
					profile && profile?.role === Profile.Role.DeliveryBoy
						? profile
						: null,
				);
			}, deliveryBoyProfileCollection.doc(profile.uid));
	}, [profile]);

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.DeliveryBoy)
		throw new Error("Hook only for DeliveryBoy Profile");

	function toggleDutyStatus() {
		if (!profile) return;
		const nextStatus =
			profile.presense === DeliveryBoyType.Presence.Online
				? DeliveryBoyType.Presence.Offline
				: DeliveryBoyType.Presence.Online;

		return updateDeliveryBoyProfile({ presense: nextStatus });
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

		logOut,
		toggleDutyStatus,
		updateDeliveryBoyProfile,
	};
}
