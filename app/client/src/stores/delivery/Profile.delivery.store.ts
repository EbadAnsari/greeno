import { DeliveryBoyType, Profile } from "@shared/types";
import { useEffect } from "react";
import { profileCollection, useProfile } from "../Profile.store";

export function useDeliveryProfile() {
	const {
		user,
		profile,
		loading,
		logOut,
		setProfile,
		updateProfile: updateDeliveryProfile,
	} = useProfile<Profile.DeliveryBoy>();

	useEffect(() => {
		if (profile)
			return profileCollection.onSnapshot((snapshot) => {
				const profile = snapshot.data();
				setProfile(
					profile && profile?.role === Profile.Role.DeliveryBoy
						? profile
						: null,
				);
			}, profileCollection.doc(profile.uid));
	}, [profile]);

	if (!user || !profile) throw new Error("Hook used after authentication");
	else if (profile.role !== Profile.Role.DeliveryBoy)
		throw new Error("Hook only for DeliveryBoy Profile");

	const toggleDutyStatus = async () => {
		const nextStatus =
			profile.status === DeliveryBoyType.Status.Online
				? DeliveryBoyType.Status.Offline
				: DeliveryBoyType.Status.Online;

		await updateDeliveryProfile({ status: nextStatus });
	};

	return {
		user,
		profile,
		loading,

		logOut,
		toggleDutyStatus,
		updateDeliveryProfile,
	};
}
