import {
	ConfirmationResult,
	createUserWithEmailAndPassword,
	GoogleAuthProvider,
	RecaptchaVerifier,
	signInAnonymously,
	signInWithEmailAndPassword,
	signInWithPhoneNumber,
	signInWithPopup,
	signOut,
	updateProfile,
	User,
} from "firebase/auth";

import { auth, isFirebaseConfigured } from "./config";

export interface PhoneAuthSetup {
	verifier: RecaptchaVerifier;
	confirmationResult: ConfirmationResult | null;
}

export const authService = {
	/**
	 * Email + Password Signup
	 */
	async signUpWithEmail(
		email: string,
		password: string,
		fullName?: string,
	): Promise<User | null> {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		const result = await createUserWithEmailAndPassword(
			auth,
			email,
			password,
		);

		if (fullName && result.user) {
			try {
				await updateProfile(result.user, { displayName: fullName });
			} catch (err) {
				console.warn("Failed to set Auth displayName:", err);
			}
		}

		return result.user;
	},

	/**
	 * Email + Password Login
	 */
	async signInWithEmail(
		email: string,
		password: string,
	): Promise<User | null> {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		const result = await signInWithEmailAndPassword(auth, email, password);

		return result.user;
	},

	/**
	 * Initialize reCAPTCHA for Phone OTP
	 */
	setupPhoneAuth(buttonElementId: string): RecaptchaVerifier | null {
		if (!isFirebaseConfigured() || !auth) {
			console.warn("Firebase Auth is not initialized.");
			return null;
		}

		return new RecaptchaVerifier(auth, buttonElementId, {
			size: "invisible",
			callback: () => {
				console.log("reCAPTCHA solved");
			},
		});
	},

	/**
	 * Send Phone OTP
	 */
	async sendPhoneOtp(
		phoneNumber: string,
		recaptchaVerifier: RecaptchaVerifier,
	): Promise<ConfirmationResult | null> {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		return await signInWithPhoneNumber(
			auth,
			phoneNumber,
			recaptchaVerifier,
		);
	},

	/**
	 * Google Sign-In
	 */
	async signInWithGoogle(): Promise<User | null> {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		const provider = new GoogleAuthProvider();

		const result = await signInWithPopup(auth, provider);

		return result.user;
	},

	/**
	 * Anonymous Guest Login
	 */
	async signInAsGuest(): Promise<User | null> {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		const result = await signInAnonymously(auth);

		return result.user;
	},

	/**
	 * Logout
	 */
	async logOut(): Promise<void> {
		if (!isFirebaseConfigured() || !auth) {
			return;
		}

		await signOut(auth);
	},

	/**
	 * Current Firebase User
	 */
	getCurrentUser(): User | null {
		if (!isFirebaseConfigured() || !auth) {
			return null;
		}

		return auth.currentUser;
	},
};
