import { Authentication, FirestoreWrapper, PhoneNumber } from "@services";
import { Collections, Profile } from "@shared/types";
import { UserCredential, type User as FirebaseUser } from "firebase/auth";
import { create } from "zustand";

export const profileCollection = new FirestoreWrapper(Collections.Profile);

const userAuth = new Authentication();

interface ProfileStoreState<T extends Profile.Profile> {
	user: FirebaseUser | null;
	loading: boolean;
	profile: Profile.Profile | null;

	initCaptcha(): void;

	setProfile(profile: T | null): void;
	setUser(user: FirebaseUser | null | undefined): Promise<void>;

	updateProfile(profile: Partial<T>): Promise<void>;
	createProfile(profile: T): Promise<void>;

	loginWithOtp(phone: PhoneNumber): Promise<void>;
	verifyOTP(code: string): Promise<UserCredential>;

	loginWithGoogle(): void;
	logOut(): Promise<void>;
}

const profile = <T extends Profile.Profile>() =>
	create<ProfileStoreState<T>>((set, get) => {
		// Initialize captcha if DOM is ready
		if (typeof window !== "undefined") {
			// TODO initialize captcha should be in the AuthRouteWrapper
			// setTimeout(() => {
			// 	userAuth.initializeCaptcha("recaptcha-container");
			// }, 0);
		}

		function setProfile(profile: T) {
			set({ profile: { ...profile }, loading: false });
		}

		function setUser(
			user: ProfileStoreState<T>["user"],
			profile: ProfileStoreState<T>["profile"],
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
				set({ profile, loading: false });
			},

			async setUser(user) {
				let profile: ProfileStoreState<T>["profile"] = null;
				if (user) {
					try {
						profile =
							(await profileCollection.getDoc(user.uid)).data() ??
							null;
						setUser(user, profile);
					} catch (err) {
						console.error("Failed to load user profile:", err);
					}
				} else user = null;

				setUser(user, profile);
			},

			async updateProfile(profile) {
				const targetUid = get().user?.uid;
				if (!targetUid) return;
				await profileCollection.updateDoc(targetUid, profile);
				const current = get().profile;
				if (current)
					set({
						profile: { ...current, ...profile },
					});
			},

			async createProfile(profile: T) {
				const { user } = get();

				if (!user) throw new Error("No authenticated user found");
				else if (!user.phoneNumber)
					throw new Error("Phone Number not found");

				const uid = user.uid;
				await profileCollection.setDoc(uid, profile);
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

export const useProfile = <T extends Profile.Profile>() => profile<T>()();
