import { doc, getDoc, setDoc } from "firebase/firestore";
import { UserProfile } from "../../types";
import { firestore, isFirebaseConfigured } from "./config";

/**
 * Customer Profile Firestore Service Layer
 */
export const userService = {
	/**
	 * Fetch customer profile document from `users/{uid}`
	 */
	async getUserProfile(uid: string): Promise<UserProfile | null> {
		if (!isFirebaseConfigured() || !firestore) return null;
		try {
			const userRef = doc(firestore, "users", uid);
			const snapshot = await getDoc(userRef);
			if (snapshot.exists()) {
				return snapshot.data() as UserProfile;
			}
			return null;
		} catch (error) {
			console.warn("Firestore getUserProfile error:", error);
			return null;
		}
	},

	/**
	 * Create or update customer profile in `users/{uid}`
	 */
	async saveUserProfile(uid: string, profile: UserProfile): Promise<void> {
		if (!isFirebaseConfigured() || !firestore) return;
		try {
			const userRef = doc(firestore, "users", uid);
			await setDoc(userRef, profile, { merge: true });
		} catch (error) {
			console.warn("Firestore saveUserProfile error:", error);
		}
	},
};
