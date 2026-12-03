import { Authentication, FirestoreWrapper, PhoneNumber } from "@services";
import {
	CollectionIDs,
	Collections,
	CollectionType,
	FieldPath,
	Profile,
	UpdateData,
} from "@shared/types";
import { UserCredential, type User as FirebaseUser } from "firebase/auth";
import { create } from "zustand";

export const clientProfileCollection = new FirestoreWrapper(
	Collections.UserProfile,
);

export const deliveryBoyProfileCollection = new FirestoreWrapper(
	Collections.DeliveryBoyProfile,
);
export const adminProfileCollection = new FirestoreWrapper(
	Collections.AdminProfile,
);

async function collectionFromRole(user: FirebaseUser) {
	const { claims } = await user.getIdTokenResult(true);
	const { role } = claims as { role: Profile.Role };
	switch (role) {
		case Profile.Role.Admin:
			return adminProfileCollection;
		case Profile.Role.User:
			return clientProfileCollection;
		case Profile.Role.DeliveryBoy:
			return deliveryBoyProfileCollection;
	}
}

type ProfileType =
	| Collections.AdminProfile
	| Collections.UserProfile
	| Collections.DeliveryBoyProfile;

const userAuth = new Authentication();

interface ProfileStoreState<
	Type extends ProfileType,
	Collection = CollectionType[Type],
	Key extends Exclude<
		FieldPath<CollectionType[Type]>,
		(typeof CollectionIDs)[Type]
	> = Exclude<FieldPath<CollectionType[Type]>, (typeof CollectionIDs)[Type]>,
> {
	user: FirebaseUser | null;
	loading: boolean;
	profile: Collection | null;

	initCaptcha(): void;

	setProfile(profile: Collection | null): void;
	setUser(user: FirebaseUser | null | undefined): Promise<void>;

	updateProfile(
		collection: FirestoreWrapper<Type, Key>,
		profile: UpdateData<CollectionType[Type]>,
	): Promise<void>;

	createProfile<
		Key extends Exclude<
			FieldPath<CollectionType[Type]>,
			(typeof CollectionIDs)[Type]
		>,
	>(
		collection: FirestoreWrapper<Type, Key>,
		profile: CollectionType[Type],
	): Promise<void>;

	loginWithOtp(phone: PhoneNumber): Promise<void>;
	verifyOTP(code: string): Promise<UserCredential>;

	loginWithGoogle(): void;
	logOut(): Promise<void>;
}

const profile = create<ProfileStoreState<ProfileType>>((set, get) => {
	// Initialize captcha if DOM is ready
	if (typeof window !== "undefined") {
		// FIXME initialize captcha should be in the AuthRouteWrapper
		// setTimeout(() => {
		// 	userAuth.initializeCaptcha("recaptcha-container");
		// }, 0);
	}

	function setProfile(profile: CollectionType[ProfileType] | null) {
		set({ profile: profile ? { ...profile } : null, loading: false });
	}

	function setUser(
		user: ProfileStoreState<ProfileType>["user"],
		profile: ProfileStoreState<ProfileType>["profile"],
	) {
		set({
			user: user ? { ...user } : null,
			profile: profile ? { ...profile } : null,
			loading: false,
		});
	}

	return {
		user: null,
		loading: true,
		profile: null,

		initCaptcha() {
			return userAuth.initializeCaptcha("recaptcha-container");
		},

		setProfile(profile) {
			setProfile(profile);
		},

		async setUser(user) {
			let profile: CollectionType[ProfileType] | null = null;
			if (user) {
				const collection = await collectionFromRole(user);

				try {
					profile =
						(await collection.getDoc(user.uid)).data() ?? null;
					setUser(user, profile);
				} catch (err) {
					console.error("Failed to load user profile:", err);
				}
			} else user = null;
			setUser(user, profile);
		},

		async updateProfile(collection, profile) {
			const targetUid = get().user?.uid;
			if (!targetUid) return;
			await collection.updateDoc(targetUid, profile);
			const current = get().profile;
			if (current)
				set({
					profile: {
						...current,
						...profile,
					} as CollectionType[ProfileType],
				});
		},

		async createProfile(collection, profile) {
			const { user } = get();

			if (!user) throw new Error("No authenticated user found");
			else if (!user.phoneNumber)
				throw new Error("Phone Number not found");

			const uid = user.uid;
			await collection.setDoc(uid, profile);
			set({ profile: { ...profile, uid } });
		},

		loginWithOtp(phone) {
			userAuth.initializeCaptcha("recaptcha-container");
			return userAuth.loginWithPhoneNumber(phone);
		},

		verifyOTP(code) {
			return userAuth.verifyOTP(code);
		},

		loginWithGoogle() {
			userAuth.loginWithGoogleAuth();
		},

		logOut() {
			set({ user: null, profile: null });
			return userAuth.logOut();
		},
	};
});

export function useProfile<T extends ProfileType>() {
	return profile() as ProfileStoreState<T>;
}
