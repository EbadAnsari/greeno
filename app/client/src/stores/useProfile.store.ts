import { Authentication, PhoneNumber } from "@fb/auth.utils";
import { cartCollection } from "@fb/cart.collection";
import { Collections, Profile } from "@shared/types";
import { UserCredential, type User as FirebaseUser } from "firebase/auth";
import { serverTimestamp } from "firebase/firestore";
import { create } from "zustand";
import { FirestoreWrapper } from "../services/firebase/firestore.utils";
import { useCart } from "./useCart.store";
import { useProduct } from "./useProduct.store";

export const profileCollection = new FirestoreWrapper(Collections.Profile);

export const userAuth = new Authentication();

interface ProfileStoreState {
	user: FirebaseUser | null;
	loading: boolean;
	profile: Profile | null;

	initCaptcha(): void;
	setUser(user: FirebaseUser | null | undefined): Promise<void>;
	updateUserProfile(profile: Partial<Profile>): Promise<void>;
	createProfile(fullName: string, email: string): Promise<void>;

	loginWithOtp(phone: PhoneNumber): Promise<void>;
	verifyOTP(code: string): Promise<UserCredential>;

	loginWithGoogle(): void;
	logOut(): Promise<void>;
}

export const useProfile = create<ProfileStoreState>((set, get) => {
	// Initialize captcha if DOM is ready
	if (typeof window !== "undefined") {
		// TODO initialize captcha should be in the AuthRouteWrapper
		// setTimeout(() => {
		// 	userAuth.initializeCaptcha("recaptcha-container");
		// }, 0);
	}

	return {
		user: null,
		loading: true,
		profile: null,

		initCaptcha() {
			return userAuth.initializeCaptcha("recaptcha-container");
		},

		async setUser(user) {
			const updates: Partial<
				Pick<ProfileStoreState, "user" | "profile" | "loading">
			> = { user, profile: null, loading: true };

			set({ ...updates });
			if (!user) return;

			try {
				updates.profile =
					(await profileCollection.getDoc(user.uid)).data() ?? null;
			} catch (err) {
				console.error("Failed to load user profile:", err);
			} finally {
				updates.loading = false;
			}

			set({ ...updates });
		},

		async updateUserProfile(profile) {
			const targetUid = get().user?.uid;
			if (!targetUid) return;
			await profileCollection.updateDoc(targetUid, profile);
			const current = get().profile;
			if (current) set({ profile: { ...current, ...profile } });
		},

		// TODO save profile
		async createProfile(fullName, email) {
			const { user } = get();
			if (!user) throw new Error("No authenticated user found");
			else if (!user.phoneNumber)
				throw new Error("Phone Number not found");

			const uid = user.uid;

			const profile: Profile = {
				uid,
				fullName: fullName,
				mobileNumber: user.phoneNumber,
				email,
				cartItems: [],
				createdAt: serverTimestamp(),
				wishlist: [],
				emailVarified: false,
			};

			await profileCollection.setDoc(uid, profile);
			set({ profile });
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

useProfile.subscribe(({ profile }) => {
	if (!profile) return;
	cartCollection.ids = [profile.uid];

	cartCollection.onSnapshot((snapshot) => {
		useCart.setState({ cartItems: snapshot.docs.map((doc) => doc.data()) });
		const { products } = useProduct.getState();
		useCart.getState().populateProducts(products);
	});
});
