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

async function collectionFromRole(firebaseUser: FirebaseUser) {
	console.log(firebaseUser);
	const { claims } = await firebaseUser.getIdTokenResult(true);
	const { role } = claims as { role: Profile.Role };

	// FIXME
	// TODO
	if (import.meta.env.PROD) return clientProfileCollection;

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
	Collection extends CollectionType[Type] = CollectionType[Type],
	Key extends Exclude<FieldPath<Collection>, (typeof CollectionIDs)[Type]> =
		Exclude<FieldPath<Collection>, (typeof CollectionIDs)[Type]>,
> {
	user: FirebaseUser | null;
	loading: boolean;
	profile: Collection | null;

	initCaptcha(): void;

	setProfile(profile: Collection | null): void;
	setUser(firebaseUser: FirebaseUser | null | undefined): Promise<void>;

	updateProfile(
		collection: FirestoreWrapper<Type, Collection, Key>,
		profile: UpdateData<CollectionType[Type]>,
	): Promise<void>;

	createProfile(
		collection: FirestoreWrapper<Type, Collection, Key>,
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

		async setUser(firebaseUser) {
			let profile: CollectionType[ProfileType] | null = null;
			if (firebaseUser) {
				const collection = await collectionFromRole(firebaseUser);

				try {
					profile =
						(await collection.getDoc(firebaseUser.uid)).data() ??
						null;
					setUser(firebaseUser, profile);
				} catch (err) {
					console.error("Failed to load user profile:", err);
				}
			} else firebaseUser = null;
			setUser(firebaseUser, profile);
		},

		async updateProfile(collection, profile) {
			const targetUid = get().user?.uid;
			if (!targetUid) return;
			await collection.updateDoc(targetUid, profile);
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
